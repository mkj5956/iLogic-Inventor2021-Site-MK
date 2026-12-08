use std::env;
use std::ffi::OsStr;
use std::fs::File;
use std::io::{self, BufRead, IsTerminal, Read, Write};
use std::path::{Component, Path};
use std::process::ExitCode;

const MAX_REQUEST_BYTES: u64 = 96;
const MAGIC: &str = "MK-ILOGIC-REQUEST/1";

// Preview registrations are independent from the production run allowlist.
// The run allowlist is empty and this binary has no execution backend.
const RUN_ALLOWLIST: &[&str] = &[];

#[derive(Debug, PartialEq, Eq)]
struct Preview {
    id: &'static str,
    title: &'static str,
}

fn parse_request(bytes: &[u8]) -> Result<Preview, &'static str> {
    if bytes.len() as u64 > MAX_REQUEST_BYTES {
        return Err("Request is too large.");
    }
    let request = std::str::from_utf8(bytes).map_err(|_| "Request must be UTF-8.")?;
    let request = request.replace("\r\n", "\n");
    let mut lines = request.split_terminator('\n');
    if lines.next() != Some(MAGIC) {
        return Err("Unknown request format.");
    }
    let id = lines.next().ok_or("Rule ID is missing.")?;
    if lines.next().is_some() {
        return Err("Unexpected request fields.");
    }
    match id {
        "document-summary" => Ok(Preview {
            id: "document-summary",
            title: "Document summary / 현재 문서 정보",
        }),
        _ => Err("Rule ID is unavailable for preview."),
    }
}

fn inspect(path: &Path) -> Result<Preview, Box<dyn std::error::Error>> {
    if path.extension() != Some(OsStr::new("mk-ilogic")) {
        return Err("Choose a local .mk-ilogic file.".into());
    }
    let canonical = path.canonicalize()?;
    #[cfg(windows)]
    {
        use std::path::Prefix;
        if !matches!(
            canonical.components().next(),
            Some(Component::Prefix(prefix)) if matches!(prefix.kind(), Prefix::Disk(_) | Prefix::VerbatimDisk(_))
        ) {
            return Err("Choose a local drive file.".into());
        }
    }
    #[cfg(not(windows))]
    if !matches!(canonical.components().next(), Some(Component::RootDir)) {
        return Err("Choose a local file.".into());
    }

    let file = File::open(canonical)?;
    let meta = file.metadata()?;
    if !meta.is_file() || meta.len() > MAX_REQUEST_BYTES {
        return Err("Expected a small regular file.".into());
    }
    let mut bytes = Vec::new();
    file.take(MAX_REQUEST_BYTES + 1).read_to_end(&mut bytes)?;
    Ok(parse_request(&bytes)?)
}

fn run() -> Result<(), Box<dyn std::error::Error>> {
    let mut args = env::args_os().skip(1);
    let request = args.next().ok_or("Usage: mk-ilogic-preview <request.mk-ilogic>")?;
    if args.next().is_some() {
        return Err("Pass one request file.".into());
    }
    let preview = inspect(Path::new(&request))?;
    println!("{} ({})", preview.title, preview.id);
    println!("Execution available: {}", RUN_ALLOWLIST.contains(&preview.id));
    if !io::stdin().is_terminal() {
        return Err("Local preview acknowledgement needs an interactive console.".into());
    }
    print!("Type PREVIEW to acknowledge, or press Enter to cancel: ");
    io::stdout().flush()?;
    let mut answer = String::new();
    io::BufReader::new(io::stdin().take(32)).read_line(&mut answer)?;
    if answer.trim_end_matches(['\r', '\n']) == "PREVIEW" {
        println!("Preview acknowledged. Inventor was not opened and no rule was run.");
    } else {
        println!("Preview cancelled.");
    }
    Ok(())
}

fn main() -> ExitCode {
    match run() {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("{error}");
            ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn accepts_site_preview() {
        let file = include_bytes!("../../docs/preview.mk-ilogic");
        assert_eq!(parse_request(file).unwrap().id, "document-summary");
    }

    #[test]
    fn rejects_arguments_payloads_and_unlisted_rules() {
        for bad in [
            b"MK-ILOGIC-REQUEST/1\ndocument-summary\nurl=https://example.org\n".as_slice(),
            b"MK-ILOGIC-REQUEST/1\n../rule.vb\n",
            b"MK-ILOGIC-REQUEST/1\nunlisted\n",
            b"MK-ILOGIC-REQUEST/1\ndocument-summary\n\n",
            b"MK-ILOGIC-REQUEST/1\ndocument-summary\x00",
            b"\xEF\xBB\xBFMK-ILOGIC-REQUEST/1\ndocument-summary\n",
            &[b'x'; 97],
        ] {
            assert!(parse_request(bad).is_err());
        }
    }

    #[test]
    fn accepts_windows_line_endings() {
        assert!(parse_request(b"MK-ILOGIC-REQUEST/1\r\ndocument-summary\r\n").is_ok());
    }
}
