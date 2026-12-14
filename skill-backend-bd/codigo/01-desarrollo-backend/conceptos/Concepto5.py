import json, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, HTTPServer

def pedir(metodo, ruta, datos=None):          # hace de cliente
    cuerpo = json.dumps(datos).encode() if datos else None
    peticion = urllib.request.Request(BASE + ruta, data=cuerpo, method=metodo)
    try:
        with urllib.request.urlopen(peticion) as r:
            print(metodo, ruta, "->", r.status, r.read().decode())
    except urllib.error.HTTPError as e:
        print(metodo, ruta, "->", e.code, e.read().decode())

class Api(BaseHTTPRequestHandler):            # hace de servidor
    def log_message(self, *a): pass
    def responder(self, codigo, datos=None):
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        if datos is not None:
            self.wfile.write(json.dumps(datos).encode())

    CITAS = {1: "08:00"}

    def do_GET(self):
        self.responder(200, self.CITAS)

    def do_POST(self):
        largo = int(self.headers["Content-Length"])
        hora = json.loads(self.rfile.read(largo))["hora"]
        nuevo = max(self.CITAS, default=0) + 1
        self.CITAS[nuevo] = hora
        self.responder(201, {"id": nuevo})

    def do_DELETE(self):
        del self.CITAS[int(self.path.split("/")[-1])]
        self.responder(204)

servidor = HTTPServer(("127.0.0.1", 0), Api)   # puerto libre
BASE = "http://127.0.0.1:%d" % servidor.server_port
threading.Thread(target=servidor.serve_forever, daemon=True).start()

pedir("POST", "/citas", {"hora": "09:00"})
pedir("DELETE", "/citas/1")
pedir("GET", "/citas")
servidor.shutdown()
