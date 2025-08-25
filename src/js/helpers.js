import * as config from './config.js'

const timeOut = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(() => {
      reject(new Error(`request too long! timeout after ${s} seconds `))
    }, s * 1000);
  })
}



export const getJSON = async function (url) {
  try {
    const fetchPro = fetch(url)
    const res = await Promise.race([fetchPro, timeOut(config.TIMEOUT_SEC)])
    const data = await res.json()
    if (!res.ok) throw new Error(`${data.message} , ${res.status}`)

    return data
  }
  catch (err) {
    throw err;
  }
}

export const SendJson = async function (url, recipeCreated) {
  try {
    const fetchPro = fetch(url, {
      method: 'post',
      headers:{
        'Content-Type': 'application/json', 
      },
      body: JSON.stringify(recipeCreated)
    })
    const res = await Promise.race([fetchPro, timeOut(config.TIMEOUT_SEC)])
    const data = await res.json()
    if (!res.ok) throw new Error(`${data.message} , ${res.status}`)

    return data
  }
  catch (err) {
    throw err;
  }
}