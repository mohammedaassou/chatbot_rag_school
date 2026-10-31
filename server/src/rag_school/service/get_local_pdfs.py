from pathlib import Path


def getPdfDirectory() -> Path:
    """Return the directory containing the PDFs served by the API."""
    return Path(__file__).resolve().parents[3] / "pdfs"


def getLocalPDFs() -> list[Path]:
    """Return PDF files from the server's pdfs directory."""
    pdfs_folder = getPdfDirectory()

    print(f"Looking for PDFs in {pdfs_folder}")
    if not pdfs_folder.is_dir():
        return []

    return sorted(
        (path for path in pdfs_folder.iterdir() if path.is_file() and path.suffix.lower() == ".pdf"),
        key=lambda path: path.name.lower(),
    )
    
