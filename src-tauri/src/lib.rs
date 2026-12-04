//! CanaryPoE — Rust side.
//!
//! Responsibilities:
//! - Global hotkey (Ctrl+D) → copy the hovered item's text from the game → show the overlay.
//! - HTTP proxy for the trade / poe.ninja APIs (sets a proper User-Agent, avoids CORS).
//!
//! GGG rules we follow: one in-game action per key press (a single Ctrl+C),
//! no memory reading, no automated trading.

use std::{collections::HashMap, thread, time::Duration};

use enigo::{Direction, Enigo, Key, Keyboard, Settings};
use tauri::{AppHandle, Emitter, Manager, PhysicalPosition, State};
use tauri_plugin_clipboard_manager::ClipboardExt;
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};

/// GGG asks tools to identify themselves. Put a real contact (site, Discord or
/// email) in here before you share builds with other people.
const USER_AGENT: &str = concat!(
    "CanaryPoE/",
    env!("CARGO_PKG_VERSION"),
    " (contact: TODO-add-contact)"
);

/// Only these hosts can be reached through `api_request`.
const ALLOWED_PREFIXES: &[&str] = &[
    "https://www.pathofexile.com/api/trade2/",
    "https://poe.ninja/poe2/",
];

/// Windows virtual-key code for the C key.
const VK_C: u32 = 0x43;

fn price_check_shortcut() -> Shortcut {
    Shortcut::new(Some(Modifiers::CONTROL), Code::KeyD)
}

/// Sends Ctrl+C to the game and waits for the item text to land on the clipboard.
/// The user's previous clipboard contents are restored afterwards.
fn copy_item_text(app: &AppHandle) -> Option<String> {
    let clipboard = app.clipboard();
    let previous = clipboard.read_text().ok();
    let _ = clipboard.write_text(String::new());

    let mut enigo = Enigo::new(&Settings::default()).ok()?;
    enigo.key(Key::Control, Direction::Press).ok()?;
    enigo.key(Key::Other(VK_C), Direction::Click).ok()?;
    enigo.key(Key::Control, Direction::Release).ok()?;

    let mut copied = None;
    for _ in 0..15 {
        thread::sleep(Duration::from_millis(25));
        if let Ok(text) = clipboard.read_text() {
            if !text.trim().is_empty() {
                copied = Some(text);
                break;
            }
        }
    }

    if let Some(prev) = previous {
        let _ = clipboard.write_text(prev);
    }

    // PoE2 item text always starts with "Item Class:" (English client).
    copied.filter(|t| t.starts_with("Item Class:"))
}

fn price_check(app: &AppHandle) {
    let Some(text) = copy_item_text(app) else {
        return;
    };
    let Some(win) = app.get_webview_window("main") else {
        return;
    };

    if let Ok(cursor) = app.cursor_position() {
        let _ = win.set_position(PhysicalPosition::new(cursor.x as i32 + 24, cursor.y as i32 - 40));
    }
    let _ = win.show();
    let _ = win.set_focus();
    let _ = app.emit_to("main", "price-check", text);
}

#[derive(serde::Serialize)]
struct ApiResponse {
    status: u16,
    headers: HashMap<String, String>,
    body: String,
}

/// Minimal HTTP proxy. The frontend owns the rate limiter (ported from EE2)
/// and reads the `x-rate-limit-*` headers we pass back.
#[tauri::command]
async fn api_request(
    client: State<'_, reqwest::Client>,
    method: String,
    url: String,
    body: Option<String>,
) -> Result<ApiResponse, String> {
    if !ALLOWED_PREFIXES.iter().any(|p| url.starts_with(p)) {
        return Err(format!("blocked url: {url}"));
    }

    let mut req = match method.as_str() {
        "GET" => client.get(&url),
        "POST" => client.post(&url),
        other => return Err(format!("unsupported method: {other}")),
    }
    .header("Accept", "application/json");

    if let Some(body) = body {
        req = req.header("Content-Type", "application/json").body(body);
    }

    let res = req.send().await.map_err(|e| e.to_string())?;
    let status = res.status().as_u16();
    let headers = res
        .headers()
        .iter()
        .filter_map(|(k, v)| Some((k.as_str().to_lowercase(), v.to_str().ok()?.to_string())))
        .collect();
    let body = res.text().await.map_err(|e| e.to_string())?;

    Ok(ApiResponse { status, headers, body })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let client = reqwest::Client::builder()
        .user_agent(USER_AGENT)
        .timeout(Duration::from_secs(15))
        .build()
        .expect("failed to build http client");

    tauri::Builder::default()
        .manage(client)
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(|app, shortcut, event| {
                    if event.state() == ShortcutState::Pressed
                        && shortcut == &price_check_shortcut()
                    {
                        let app = app.clone();
                        thread::spawn(move || price_check(&app));
                    }
                })
                .build(),
        )
        .setup(|app| {
            app.global_shortcut().register(price_check_shortcut())?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![api_request])
        .run(tauri::generate_context!())
        .expect("error while running CanaryPoE");
}
