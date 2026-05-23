import urllib.request
import os

tech_dir = r"c:\Users\7CIN\Desktop\Avanish Portfolio\src\assets\tech"

# unpkg devicon paths
devicon_urls = {
    "nextjs.png": "https://unpkg.com/devicon@2.14.0/icons/nextjs/nextjs-original.png",
    "python.png": "https://unpkg.com/devicon@2.14.0/icons/python/python-original.png",
    "java.png": "https://unpkg.com/devicon@2.14.0/icons/java/java-original.png",
    "postgresql.png": "https://unpkg.com/devicon@2.14.0/icons/postgresql/postgresql-original.png",
    "aws.png": "https://unpkg.com/devicon@2.14.0/icons/amazonwebservices/amazonwebservices-original-wordmark.png",
    "redis.png": "https://unpkg.com/devicon@2.14.0/icons/redis/redis-original.png",
    "kafka.png": "https://unpkg.com/devicon@2.14.0/icons/apachekafka/apachekafka-original.png"
}

headers = {'User-Agent': 'Mozilla/5.0'}

for filename, url in devicon_urls.items():
    dest_path = os.path.join(tech_dir, filename)
    print(f"Downloading {url} to {dest_path}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(dest_path, "wb") as f:
                f.write(response.read())
            print(f"SUCCESS: Downloaded {filename}")
    except Exception as e:
        print(f"Failed {filename}: {e}")
        if filename == "aws.png":
            # try plain wordmark or original
            fallback_url = "https://unpkg.com/devicon@2.14.0/icons/amazonwebservices/amazonwebservices-original.png"
            print(f"Trying AWS fallback: {fallback_url}")
            try:
                req = urllib.request.Request(fallback_url, headers=headers)
                with urllib.request.urlopen(req) as response:
                    with open(dest_path, "wb") as f:
                        f.write(response.read())
                print("SUCCESS: Downloaded AWS fallback")
            except Exception as fe:
                print(f"AWS fallback failed: {fe}")
