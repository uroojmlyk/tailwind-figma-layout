  <script>
        // Simple animation for stats counter (optional)
        document.addEventListener('DOMContentLoaded', function() {
            const stats = document.querySelectorAll('.stat-value');
            
            stats.forEach(stat => {
                const target = parseFloat(stat.textContent);
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = stat.textContent; // Keep original text
                        clearInterval(timer);
                    }
                }, 30);
            });
        });
    </script>
