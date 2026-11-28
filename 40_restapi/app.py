from flask import Flask, render_template
import urllib.request
import json

app = Flask(__name__)

@app.route("/")
def home():
    with open("key_nasa.txt", "r") as file:
        key = file.read().strip()
    url = "https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1&api_key=" + key
    response = urllib.request.urlopen(url)
    data = json.loads(response.read())

    picture = data[0]
    return render_template("main.html",
                           title=picture["title"],
                           explanation=picture["explanation"],
                           image=picture.get("hdurl"))

if __name__ == "__main__":
    app.run(debug=True)