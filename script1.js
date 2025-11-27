const data = [
  {
    id: 4,
    companyName: "Tokyo Traders",
    contactName: "Yoshi Nagase",
    contactTitle: "Marketing Manager",
  },
  {
    id: 5,
    companyName: "Cooperativa de Quesos 'Las Cabras'",
    contactName: "Antonio del Valle Saavedra",
    contactTitle: "Export Administrator",
  },
  {
    id: 6,
    companyName: "Mayumi's",
    contactName: "Mayumi Ohno",
    contactTitle: "Marketing Representative",
  },
  {
    id: 7,
    companyName: "Pavlova Ltd.",
    contactName: "Ian Devling",
    contactTitle: "Marketing Manager",
  },
  {
    id: 8,
    companyName: "Specialty Biscuits Ltd.",
    contactName: "Peter Wilson",
    contactTitle: "Sales Representative",
  },
  {
    id: 9,
    companyName: "PB Knäckebröd AB",
    contactName: "Lars Peterson",
    contactTitle: "Sales Agent",
  },
  {
    id: 10,
    companyName: "Refrescos Americanas LTDA",
    contactName: "Carlos Diaz",
    contactTitle: "Marketing Manager",
  },
];

const cards = document.getElementById("cards");

data.forEach((x) => {
  cards.innerHTML += `
                <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-2">
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">${x.companyName}</h5>
                            <p>${x.contactName}</p>
                            <p>${x.contactTitle}</p>
                        </div>
                    </div>
                </div>
            `;
});
