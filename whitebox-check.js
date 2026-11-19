
const { validateBookingInput } = require("./server/logic");

// Waktu acuan supaya hasil pengujian konsisten
const now = new Date(2030, 4, 30, 9, 0, 0);

const testCases = [
  {
    id: "TC-01",
    input: {
      date: "2030/06/01",
      start_time: "10:00",
      duration: 2,
    },
    expected: "Tanggal tidak valid.",
  },
  {
    id: "TC-02",
    input: {
      date: "2030-06-01",
      start_time: "10:30",
      duration: 2,
    },
    expected: "Jam mulai tidak valid.",
  },
  {
    id: "TC-03",
    input: {
      date: "2030-06-01",
      start_time: "10:00",
      duration: 4,
    },
    expected: "Durasi harus antara 1 sampai 3 jam.",
  },
  {
    id: "TC-04",
    input: {
      date: "2030-06-01",
      start_time: "21:00",
      duration: 2,
    },
    expected:
      "Jam booking harus berada dalam jam operasional (08.00 - 22.00).",
  },
  {
    id: "TC-05",
    input: {
      date: "2030-05-29",
      start_time: "10:00",
      duration: 2,
    },
    expected: "Tanggal dan jam booking tidak boleh di masa lalu.",
  },
  {
    id: "TC-06",
    input: {
      date: "2030-06-01",
      start_time: "10:00",
      duration: 2,
    },
    expected: null,
  },
];

let passed = 0;

for (const tc of testCases) {
  const actual = validateBookingInput(tc.input, now);
  const success = actual === tc.expected;

  if (success) passed++;

  console.log(
    `${tc.id} | ${success ? "LULUS" : "GAGAL"}`
  );
  console.log("Expected:", tc.expected);
  console.log("Actual  :", actual);
  console.log("-----------------------------");
}

console.log(
  `HASIL AKHIR: ${passed}/${testCases.length} test case lulus`
);

if (passed !== testCases.length) {
  process.exitCode = 1;
}
