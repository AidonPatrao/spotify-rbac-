const ImageKit = require('@imagekit/nodejs')

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function fileUpload(file) {
   const data = await client.files.upload({
        file: file.toString('base64'),
        fileName: 'file1',
        folder: 'spotify/music'
    })
    return data
}

module.exports = {fileUpload}