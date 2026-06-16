FROM nginx:alpine
COPY . /usr/share/jenkins/html
EXPOSE 80

