import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import { calcularNotaNecesaria } from "./components/Notas";

beforeEach(() => {
  localStorage.clear();
  document.body.className = "";
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([{ date: "2099-01-01", localName: "Año Nuevo" }]),
    })
  );
});

function irA(pestana) {
  fireEvent.click(screen.getByRole("button", { name: "Mis unidades didácticas" }));
  fireEvent.click(screen.getByRole("button", { name: "Entrar al curso" }));
  fireEvent.click(screen.getByRole("button", { name: pestana }));
}

test("calcula lo que se necesita en el final con parcial 17", () => {
  const resultado = calcularNotaNecesaria(17);
  expect(resultado.puntos).toBe(10.34);
  expect(resultado.entera).toBe(11);
});

test("con parcial 13 se necesita 13 en el final", () => {
  expect(calcularNotaNecesaria(13).entera).toBe(13);
});

test("muestra la pagina de inicio", () => {
  render(<App />);
  expect(screen.getByText("Hola, estudiante")).toBeInTheDocument();
});

test("la pagina de notas muestra cuanto se necesita en el final", () => {
  render(<App />);
  irA("Notas");
  expect(screen.getByText(/10.34 pts/)).toBeInTheDocument();
});

test("al cambiar el parcial se actualiza el calculo", () => {
  render(<App />);
  irA("Notas");
  fireEvent.change(screen.getByLabelText("Nota del parcial"), { target: { value: "11" } });
  expect(screen.getByText(/15 \(14.34 pts\)/)).toBeInTheDocument();
});

test("el modo oscuro cambia la clase del body", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Modo oscuro" }));
  expect(document.body.classList.contains("dark-mode")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Modo oscuro" }));
  expect(document.body.classList.contains("dark-mode")).toBe(false);
});

test("la asistencia cambia en bucle presente, tardanza, falta", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "ASISTENCIAS" }));
  const celda = () => screen.getByLabelText("Yhordan Yaja Chanpi lunes: presente");
  expect(celda()).toHaveClass("presente");

  fireEvent.click(celda());
  expect(screen.getByLabelText("Yhordan Yaja Chanpi lunes: tardanza")).toHaveClass("tardanza");

  fireEvent.click(screen.getByLabelText("Yhordan Yaja Chanpi lunes: tardanza"));
  expect(screen.getByLabelText("Yhordan Yaja Chanpi lunes: falta")).toHaveClass("falta");

  fireEvent.click(screen.getByLabelText("Yhordan Yaja Chanpi lunes: falta"));
  expect(screen.getByLabelText("Yhordan Yaja Chanpi lunes: presente")).toHaveClass("presente");
});
