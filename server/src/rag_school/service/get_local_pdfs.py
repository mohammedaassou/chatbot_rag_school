from pathlib import Path


def getLocalPDFs() -> list[Path]:
    """Return PDF files from the server's pdfs directory."""
    pdfs_folder = Path(__file__).resolve().parents[3] / "pdfs"

    print(f"Looking for PDFs in {pdfs_folder}")
    if not pdfs_folder.is_dir():
        return []

    return [
        path for path in pdfs_folder.iterdir()
    ]
    
