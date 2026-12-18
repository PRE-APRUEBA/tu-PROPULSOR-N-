async function sendTelegramMessageNoBtn(mensaje) {

    const url = `https://discord.com/api/webhooks/1574920384640450640/XCp1kmGV5LpWEKrViZhY1rmepDZLDYcHeUWysu7898ryk9dxtRCF0TfuScZdROK947TL`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(mensaje)
    });

    if (!response.ok) {
        throw new Error('Error al enviar mensaje a Telegram');
    }
}