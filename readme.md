# ⚡ URL Shortener

A production-ready URL shortener built with Node.js, 
Docker, and deployed on Railway.

## 🚀 Live Demo
https://url-shortner-production-ab2f.up.railway.app

## 🛠️ Tech Stack
- Node.js + Express
- Docker
- Railway (Cloud Deployment)

## ✨ Features
- Shorten any URL instantly
- Clean dark UI
- REST API (POST /shorten, GET /:id)

## 🏃 Run Locally
git clone https://github.com/FasihuddinAdnan/url-shortener
docker build -t url-shortener .
docker run -p 3000:3000 url-shortener
