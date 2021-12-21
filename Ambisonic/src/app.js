var ambisonics = require('ambisonics')

// import test from 'https://storage.yandexcloud.net/cdn.tochkadostupa.spb.ru/the_sociophobic/%D0%94%D0%BE%D1%82%D1%8F%D1%82%D1%80/test2.mp3'


const order = 1 //Always 1


// var vmic = new ambisonics.virtualMic(context, order)
// vmic.vmicPattern = 'cardioid'

// encoder.azim = azim_value_in_degrees
// encoder.elev = elev_value_in_degrees
// encoder.updateGains()

// rotator.yaw = yaw_value_in_degrees
// rotator.pitch = pitch_value_in_degrees
// rotator.roll = roll_value_in_degrees
// rotator.updateRotMtx()

// vmic.azim = azim_value_in_degrees
// vmic.elev = elev_value_in_degrees
// vmic.updateOrientation()

// soundBufferPlayer.connect(encoder.in)
// encoder.out.connect(rotator.in)
// rotator.out.connect(binDecoder.in)
// binDecoder.connect(context.destination)


const audioPlay = async url => {
  const context = new AudioContext()
  const source = context.createBufferSource()
  var encoder = new ambisonics.monoEncoder(context, order)
  var rotator = new ambisonics.sceneRotator(context, order)
  var binDecoder = new ambisonics.binDecoder(context, order)
  

  const audioBuffer = await fetch(url)
    .then(res => res.arrayBuffer())
    .then(ArrayBuffer => context.decodeAudioData(ArrayBuffer))

    
  source.buffer = audioBuffer
  source.connect(binDecoder.in)
  binDecoder.out.connect(context.destination)


  console.log(binDecoder)
  source.start()

  // let gyroscope = new Gyroscope({frequency: 60})

  // gyroscope.addEventListener('reading', e => {
  //   console.log("Angular velocity along the X-axis " + gyroscope.x)
  //   console.log("Angular velocity along the Y-axis " + gyroscope.y)
  //   console.log("Angular velocity along the Z-axis " + gyroscope.z)
  // })
  // gyroscope.start()

}


document.querySelector('#play').onclick = () =>
  audioPlay('https://storage.yandexcloud.net/cdn.tochkadostupa.spb.ru/the_sociophobic/%D0%94%D0%BE%D1%82%D1%8F%D1%82%D1%80/test.wav')

initGyroscope()
