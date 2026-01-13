import tkinter as tk
import threading
import uvicorn
import webbrowser
from main import app 

class ApiControlPanel:
    def __init__(self, root):
        self.root = root
        self.root.title("API Gateway Manager")
        self.root.geometry("400x300")
        
        tk.Label(root, text="Service Administration", font=("Arial", 12, "bold")).pack(pady=20)
        
        self.btn_run = tk.Button(root, text="START API SERVICE", bg="#004a99", fg="white", 
                                command=self.run_service, height=2, width=30)
        self.btn_run.pack(pady=10)
        
        tk.Button(root, text="Open Swagger UI", width=30, 
                  command=lambda: webbrowser.open("http://127.0.0.1:8000/docs")).pack(pady=5)
        
        tk.Button(root, text="Open GraphQL IDE", width=30, 
                  command=lambda: webbrowser.open("http://127.0.0.1:8000/graphql")).pack(pady=5)

    def run_service(self):
        thread = threading.Thread(target=lambda: uvicorn.run(app, host="127.0.0.1", port=8000), daemon=True)
        thread.start()
        self.btn_run.config(state="disabled", text="SERVICE RUNNING")

if __name__ == "__main__":
    root = tk.Tk()
    ApiControlPanel(root)
    root.mainloop()