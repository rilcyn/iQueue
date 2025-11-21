
document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-item");
  const views = document.querySelectorAll(".view");
  const jumpButtons = document.querySelectorAll("[data-view-jump]");
  const themeToggle = document.getElementById("themeToggle");

  const setActiveView = (viewName) => {
    views.forEach((view) => {
      view.classList.toggle("view-active", view.dataset.view === viewName);
    });
    navButtons.forEach((btn) => {
      btn.classList.toggle("nav-item-active", btn.dataset.view === viewName);
    });
  };

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const viewName = btn.dataset.view;
      if (viewName) {
        setActiveView(viewName);
      }
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const viewName = btn.dataset.viewJump;
      setActiveView(viewName);
      // Smooth scroll main to top
      document.querySelector(".main").scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Simple theme toggler
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    if (next === "dark") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  });

  // Charts
  const overviewCtx = document.getElementById("overviewTrafficChart");
  const opsWaitCtx = document.getElementById("opsWaitChart");
  const employeeEnergyCtx = document.getElementById("employeeEnergyChart");
  const consumerArrivalCtx = document.getElementById("consumerArrivalChart");
  const parkingFlowCtx = document.getElementById("parkingFlowChart");

  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "rgba(226,232,240,0.8)",
          font: { size: 10 }
        }
      },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.96)",
        borderColor: "rgba(148,163,184,0.6)",
        borderWidth: 1,
        titleColor: "#e5e7eb",
        bodyColor: "#cbd5f5",
        padding: 8
      }
    },
    scales: {
      x: {
        ticks: {
          color: "rgba(148,163,184,0.9)",
          font: { size: 10 }
        },
        grid: { color: "rgba(30,64,175,0.35)" }
      },
      y: {
        ticks: {
          color: "rgba(148,163,184,0.9)",
          font: { size: 10 }
        },
        grid: { color: "rgba(30,64,175,0.28)" }
      }
    }
  };

  if (overviewCtx) {
    new Chart(overviewCtx, {
      type: "line",
      data: {
        labels: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
        datasets: [
          {
            label: "People tracked",
            data: [220, 420, 620, 910, 1380, 1260, 920],
            borderColor: "#38bdf8",
            borderWidth: 2,
            tension: 0.4,
            fill: false
          },
          {
            label: "Vehicles tracked",
            data: [80, 120, 180, 260, 340, 320, 280],
            borderColor: "#a855f7",
            borderWidth: 2,
            tension: 0.4,
            fill: false
          }
        ]
      },
      options: {
        ...chartDefaults,
        plugins: {
          ...chartDefaults.plugins,
          legend: {
            position: "bottom",
            labels: chartDefaults.plugins.legend.labels
          }
        }
      }
    });
  }

  if (opsWaitCtx) {
    new Chart(opsWaitCtx, {
      type: "bar",
      data: {
        labels: ["Security", "Check-in", "Food Court", "Parking", "Customer Service"],
        datasets: [
          {
            label: "Current avg wait (min)",
            data: [15, 7, 9, 4, 5],
            backgroundColor: [
              "rgba(248,113,113,0.78)",
              "rgba(56,189,248,0.8)",
              "rgba(234,179,8,0.85)",
              "rgba(34,197,94,0.8)",
              "rgba(129,140,248,0.85)"
            ],
            borderWidth: 0
          }
        ]
      },
      options: {
        ...chartDefaults,
        scales: {
          ...chartDefaults.scales,
          y: {
            ...chartDefaults.scales.y,
            beginAtZero: true
          }
        }
      }
    });
  }

  if (employeeEnergyCtx) {
    new Chart(employeeEnergyCtx, {
      type: "line",
      data: {
        labels: ["-90", "-75", "-60", "-45", "-30", "-15", "Now"],
        datasets: [
          {
            label: "Zone energy index",
            data: [32, 48, 70, 88, 92, 78, 64],
            borderColor: "#22c55e",
            borderWidth: 2,
            tension: 0.4,
            fill: {
              target: "origin",
              above: "rgba(34,197,94,0.18)"
            }
          }
        ]
      },
      options: {
        ...chartDefaults
      }
    });
  }

  if (consumerArrivalCtx) {
    new Chart(consumerArrivalCtx, {
      type: "line",
      data: {
        labels: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"],
        datasets: [
          {
            label: "Predicted busyness index",
            data: [20, 35, 60, 85, 92, 70, 55, 40],
            borderColor: "#38bdf8",
            borderWidth: 2,
            tension: 0.35,
            fill: {
              target: "origin",
              above: "rgba(56,189,248,0.2)"
            }
          },
          {
            label: "Recommended arrival sweet spot",
            data: [15, 28, 42, 50, 60, 55, 38, 30],
            borderColor: "#22c55e",
            borderWidth: 1.6,
            borderDash: [4, 4],
            tension: 0.35,
            fill: false
          }
        ]
      },
      options: {
        ...chartDefaults
      }
    });
  }

  if (parkingFlowCtx) {
    new Chart(parkingFlowCtx, {
      type: "bar",
      data: {
        labels: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
        datasets: [
          {
            label: "Entries / hr",
            data: [120, 160, 210, 260, 220, 180],
            backgroundColor: "rgba(56,189,248,0.8)"
          },
          {
            label: "Exits / hr",
            data: [80, 110, 160, 190, 210, 200],
            backgroundColor: "rgba(168,85,247,0.85)"
          }
        ]
      },
      options: {
        ...chartDefaults,
        scales: {
          ...chartDefaults.scales,
          y: {
            ...chartDefaults.scales.y,
            beginAtZero: true
          }
        }
      }
    });
  }
});
