async function getData(artistName,trackName) {
    try {
        const response = await fetch(`https://api.lyrics.ovh/v1/${artistName}/${trackName}`)
        const data = await response.json()

        return data;
    } catch (error) {
        console.log(error)
    }
}



async function createData() {
    const artistName=document.querySelector('.text1').value;
    const trackName=document.querySelector('.text2').value;
    const textEL = document.querySelector('.text');
    const  result= await getData(artistName,trackName);
  
    textEL.innerHTML = ''; 

    if (!result || !result.lyrics) {
        const errorEL = document.createElement('p');
        errorEL.textContent = "متن آهنگ پیدا نشد";
        textEL.append(errorEL);
        return;
    }

    const lyricsEL = document.createElement('pre'); 
    const lines = result.lyrics.split('\n'); 
    const slicedLines = lines.slice(0, 40);   
    
    lyricsEL.textContent = slicedLines.join('\n'); 
    lyricsEL.classList.add('color') 

    textEL.append(lyricsEL);

}

document.querySelector('.btn').addEventListener('click', createData);
