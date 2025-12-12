// focus-energy.js - Global Focus Energy Network

class FocusEnergyNetwork {
    constructor() {
        this.energyLevel = 87;
        this.activeUsers = 2847;
        this.totalHours = 127492;
        this.peakEnergy = 94;
        this.personalContribution = 0.02;
        this.personalRank = 1247;
        this.personalStreak = 7;

        this.init();
        this.startRealTimeUpdates();
    }

    init() {
        this.updateDisplay();
        this.animateEnergyPulse();
        this.setupNodeInteractions();
    }

    updateDisplay() {
        document.getElementById('energy-level').textContent = `${this.energyLevel}%`;
        document.getElementById('active-users').textContent = this.activeUsers.toLocaleString();
        document.getElementById('total-hours').textContent = this.totalHours.toLocaleString();
        document.getElementById('energy-peak').textContent = `${this.peakEnergy}%`;

        document.getElementById('personal-contribution').textContent = `${this.personalContribution}%`;
        document.getElementById('personal-rank').textContent = `#${this.personalRank.toLocaleString()}`;
        document.getElementById('personal-streak').textContent = `${this.personalStreak} days`;
    }

    animateEnergyPulse() {
        const pulse = document.getElementById('energy-pulse');
        const animate = () => {
            const scale = 1 + (Math.sin(Date.now() * 0.002) * 0.1);
            const opacity = 0.3 + (Math.sin(Date.now() * 0.001) * 0.2);
            pulse.style.transform = `scale(${scale})`;
            pulse.style.opacity = opacity;
            requestAnimationFrame(animate);
        };
        animate();
    }

    setupNodeInteractions() {
        const nodes = document.querySelectorAll('.node');
        nodes.forEach(node => {
            node.addEventListener('mouseenter', (e) => {
                const region = e.target.dataset.region;
                const energy = e.target.dataset.energy;
                this.showNodeTooltip(e.target, region, energy);
            });

            node.addEventListener('mouseleave', () => {
                this.hideNodeTooltip();
            });
        });
    }

    showNodeTooltip(node, region, energy) {
        let tooltip = document.querySelector('.energy-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'energy-tooltip';
            document.body.appendChild(tooltip);
        }

        const rect = node.getBoundingClientRect();
        tooltip.innerHTML = `
            <div class="tooltip-region">${region}</div>
            <div class="tooltip-energy">Focus Energy: ${energy}</div>
            <div class="tooltip-active">247 scholars active</div>
        `;

        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - 10}px`;
        tooltip.style.display = 'block';
    }

    hideNodeTooltip() {
        const tooltip = document.querySelector('.energy-tooltip');
        if (tooltip) {
            tooltip.style.display = 'none';
        }
    }

    startRealTimeUpdates() {
        // Simulate real-time data updates
        setInterval(() => {
            this.simulateEnergyFluctuation();
        }, 3000);

        // Simulate user count updates
        setInterval(() => {
            this.simulateUserActivity();
        }, 5000);

        // Simulate hour accumulation
        setInterval(() => {
            this.simulateHourProgression();
        }, 10000);
    }

    simulateEnergyFluctuation() {
        // Energy fluctuates between 75-95%
        const change = (Math.random() - 0.5) * 4;
        this.energyLevel = Math.max(75, Math.min(95, this.energyLevel + change));

        // Update peak if necessary
        if (this.energyLevel > this.peakEnergy) {
            this.peakEnergy = Math.ceil(this.energyLevel);
        }

        this.updateDisplay();
    }

    simulateUserActivity() {
        // User count fluctuates by ±50
        const change = Math.floor((Math.random() - 0.5) * 100);
        this.activeUsers = Math.max(2000, this.activeUsers + change);
        this.updateDisplay();
    }

    simulateHourProgression() {
        // Add focus hours based on active users (roughly 0.5 hours per user per 10 seconds)
        const newHours = Math.floor(this.activeUsers * 0.5);
        this.totalHours += newHours;
        this.updateDisplay();
    }

    // Method to update personal contribution when user completes sessions
    updatePersonalContribution(sessionMinutes) {
        // Each minute of focus contributes a tiny amount to global energy
        const contributionIncrease = sessionMinutes * 0.0001; // 0.01% per minute
        this.personalContribution += contributionIncrease;

        // Update rank (simplified - in reality would be based on total contribution)
        this.personalRank = Math.max(1, this.personalRank - Math.floor(contributionIncrease * 10000));

        this.updateDisplay();
    }

    // Method to update streak
    updateStreak(newStreak) {
        this.personalStreak = newStreak;
        this.updateDisplay();
    }
}

// Initialize the energy network
const energyNetwork = new FocusEnergyNetwork();

// Make it globally available for other scripts
window.focusEnergyNetwork = energyNetwork;