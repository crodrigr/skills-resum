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

    def do_GET(self):
        if self.path == "/citas/1":
            self.responder(200, {"hora": "08:00"})
        elif self.path == "/rota":
            self.responder(500, {"error": "fallo interno"})
        else:
            self.responder(404, {"error": "no existe"})

servidor = HTTPServer(("127.0.0.1", 0), Api)   # puerto libre
BASE = "http://127.0.0.1:%d" % servidor.server_port
threading.Thread(target=servidor.serve_forever, daemon=True).start()

pedir("GET", "/citas/1")
pedir("GET", "/citas/99")
pedir("GET", "/rota")
servidor.shutdown()
