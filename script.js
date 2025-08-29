document.getElementById('meuFormulario').addEventListener('submit', function (e) {
    e.preventDefault();

    const names = Array.from(document.querySelectorAll('.names')).map(input => input.value.trim());

    const message = document.getElementById('History').value;

    const dados = {
        names,
        message
    };

    fetch('https://fsdt-contact.onrender.com/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })
        .then(response => response.json())
        .then(data => {
            alert('Enviado com sucesso!');
            console.log(data);
            document.getElementById('meuFormulario').reset();
        })
        .catch(error => {
            alert('Erro ao enviar!');
            console.error(error);
        });
});