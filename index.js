document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        cursorDot.style.left = `${x}px`;
        cursorDot.style.top = `${y}px`;
        cursorOutline.animate({
            left: `${x}px`,
            top: `${y}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Reveal animations
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            if (el.getBoundingClientRect().top < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();

    // Data (Simplified for initialization)
    const data = {
        "carrera_stats": {
            "Sistemas": 13.59, "Psicología": 13.54, "Medicina": 13.44, 
            "Ingeniería Industrial": 13.34, "Administración": 13.32, 
            "Contabilidad": 13.29, "Derecho": 12.97
        },
        "scatter_study": [
            {"x": 6.4, "y": 10.8}, {"x": 4.6, "y": 13.4}, {"x": 1.8, "y": 10.2}, {"x": 6.3, "y": 14.1},
            {"x": 5.3, "y": 11.3}, {"x": 6.8, "y": 16.1}, {"x": 1.8, "y": 14.2}, {"x": 3.3, "y": 11.6},
            {"x": 6.4, "y": 11.4}, {"x": 6.8, "y": 14.7}, {"x": 3.8, "y": 15.7}, {"x": 4.2, "y": 16.0},
            {"x": 3.7, "y": 11.7}, {"x": 3.8, "y": 12.4}, {"x": 7.0, "y": 12.5}, {"x": 6.7, "y": 13.6}
        ],
        "becado_stats": {"No": 13.3, "Sí": 13.52},
        "estado_stats": {"Aprobado": 825, "Desaprobado": 175}
    };

    // Chart.js Theme Settings
    Chart.defaults.color = '#1b4332';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = '#2d6a4f';

    // Carrera Chart
    new Chart(document.getElementById('carreraChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(data.carrera_stats),
            datasets: [{
                label: 'Nota Media',
                data: Object.values(data.carrera_stats),
                backgroundColor: '#2d6a4f',
                borderRadius: 4,
                hoverBackgroundColor: '#40916c'
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { 
                x: { grid: { color: '#f1f3f5' }, border: { display: false } }, 
                y: { grid: { display: false }, border: { display: false } } 
            }
        }
    });

    // Scatter Chart
    new Chart(document.getElementById('scatterChart'), {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Nota Promedio',
                data: data.scatter_study,
                backgroundColor: '#40916c',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { color: '#f1f3f5' }, title: { display: true, text: 'Horas de Estudio' } },
                y: { grid: { color: '#f1f3f5' }, title: { display: true, text: 'Nota' } }
            }
        }
    });

    // Becado Chart
    new Chart(document.getElementById('becadoChart'), {
        type: 'bar',
        data: {
            labels: ['No Becados', 'Becados'],
            datasets: [{
                data: [13.3, 13.52],
                backgroundColor: ['#e9ecef', '#2d6a4f'],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: false, min: 12 } }
        }
    });

    // Estado Chart
    new Chart(document.getElementById('estadoChart'), {
        type: 'doughnut',
        data: {
            labels: ['Aprobados', 'Desaprobados'],
            datasets: [{
                data: [825, 175],
                backgroundColor: ['#2d6a4f', '#f43f5e'],
                borderWidth: 5,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%'
        }
    });

    // Copy R script
    const copyBtn = document.querySelector('.copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const code = document.getElementById('full-r-code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.innerText = '¡COPIADO!';
                setTimeout(() => copyBtn.innerText = 'COPIAR SCRIPT', 2000);
            });
        });
    }
});

function toggleCode(id) {
    const el = document.getElementById(id);
    el.classList.toggle('active');
}
