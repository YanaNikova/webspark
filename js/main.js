document.querySelectorAll(".date-wrapper").forEach((wrapper) => {
  const input = wrapper.querySelector(".date-input");
  const clearBtn = wrapper.querySelector(".clear-btn");
  const calendarBtn = wrapper.querySelector(".calendar-btn");

  const fp = flatpickr(input, {
    altInput: true,
    altFormat: "d_m_Y",
    dateFormat: "Y-m-d",
    allowInput: true,

    onChange: function (selectedDates, dateStr) {
      clearBtn.classList.toggle("show", dateStr !== "");
    },
  });

  calendarBtn.addEventListener("click", () => fp.open());

  clearBtn.addEventListener("click", () => {
    fp.clear();
    clearBtn.classList.remove("show");
  });
});

const buttons = document.querySelectorAll(".btn-filter .btn");
const listBlock = document.querySelector(".list");
buttons[0].classList.add("active");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (btn.classList.contains("btn-grid")) {
      listBlock.classList.add("grid");
    } else {
      listBlock.classList.remove("grid");
    }
  });
});
