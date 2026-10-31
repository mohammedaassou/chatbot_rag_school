
import uvicorn


from rag_school.api  import app



def main():
    uvicorn.run(app, port=8000)


def dev():
    uvicorn.run("rag_school.api:app", host="127.0.0.1", port=8000, reload=True)



if __name__ == "__main__":
    main()
