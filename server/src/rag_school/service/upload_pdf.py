from fastapi import File, UploadFile

from rag_school.service.get_local_pdfs import getPdfDirectory


async def upload_pdf(file: UploadFile = File(...)):
    pdf_directory = getPdfDirectory()
    pdf_directory.mkdir(parents=True, exist_ok=True)
    destination = pdf_directory / file.filename
    content = await file.read()
    destination.write_bytes(content)
    return {"message": f"{file.filename} a été ajouté avec succès."}
