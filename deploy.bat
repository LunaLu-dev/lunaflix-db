ssh -i "./key.pem" -p 22 webserver@10.0.2.172 "rm -rf /home/webserver/webserver/web/lunaflix.net/node-db"
scp -i "./key.pem" -P 22 -r ./src/* webserver@10.0.2.172:/home/webserver/webserver/web/lunaflix.net/node-db/
ssh -i "./key.pem" -p 22 webserver@10.0.2.172 "chmod 777 -R /home/webserver/webserver/web/lunaflix.net/node-db"
echo "Done Webserver has been deployed to produsction server"
