const { Server } = require('node-osc')


var oscServer = new Server(8080, '192.168.1.104', () => {
  console.log('OSC Server is listening');
})

oscServer.on('message', function (msg) {
  // console.log(`Message: ${msg}`);
  // console.log('msg')
  msg && console.log(msg)
  // oscServer.close();
});