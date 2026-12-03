from flask import Flask, render_template
import urllib.request
import json

API_KEY = "04d7c508eee586e44fa45436898e4052"

app = Flask(__name__)

@app.route("/")
def home():
    url = "https://api.openweathermap.org/data/2.5/weather?lat=40.71&lon=-74.01&units=imperial&appid=" + API_KEY

    response = urllib.request.urlopen(url)
    data = json.loads(response.read())

    return render_template("index.html", weather=data)

if __name__ == "__main__":
    app.run(debug=True)