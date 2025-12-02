const textInput = document.getElementById('text-input');
const binaryOutput = document.getElementById('binary-output');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');
const toast = document.getElementById('toast');

// Converte texto para binário em tempo real
textInput.addEventListener('input', () => {
    const text = textInput.value;
    
    if (text === "") {
        binaryOutput.value = "";
        return;
    }

    const binary = text.split('').map(char => {
        // Converte cada caractere para binário e garante 8 dígitos
        return char.charCodeAt(0).toString(2).padStart(8, '0');
    }).join(' ');

    binaryOutput.value = binary;
});

copyBtn.addEventListener('click', () => {
    if (!binaryOutput.value) return;

    navigator.clipboard.writeText(binaryOutput.value).then(() => {
        showToast("Binário copiado para a área de transferência!");
    });
});

clearBtn.addEventListener('click', () => {
    textInput.value = '';
    binaryOutput.value = '';
    textInput.focus();
});

function showToast(message) {
    toast.innerText = message;
    toast.className = "show";
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}