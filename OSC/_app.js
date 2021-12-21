const OSC = require('osc-js')
const dgram = require('dgram')


// const osc = new OSC({ plugin: new OSC.WebsocketClientPlugin() })
const osc = new OSC({ plugin: new OSC.WebsocketServerPlugin() })
// const osc = new OSC({ plugin: new OSC.DatagramPlugin() })
// const osc = new OSC({ plugin: new OSC.BridgePlugin({ udpClient: { port: 9000 } }) })

// const socket = dgram.createSocket('udp4')

// const osc = new OSC()

// osc.on('/param/density', (message, rinfo) => {
//   console.log(message.args)
//   console.log(rinfo)
// })

osc.on('/*', message => {
  console.log('message.args')
  // console.log(message.args)
})

// osc.on('/{foo,bar}/*/param', message => {
//   console.log(message.args)
// })

osc.on('open', () => {
  // const message = new OSC.Message('/test', 12.221, 'hello')
  // osc.send(message)
  console.log('server opened')
})

// osc.open({ port: 9000 })
osc.open()
// osc.close()


const osc2 = new OSC({ plugin: new OSC.WebsocketClientPlugin() })
const message = new OSC.Message('/test', 521.25, 'teststring', 665)
osc2.open({ port: 9001 })
osc2.send(message)