import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ContactHubScene from "../ContactHubScene";
import * as contactClient from "@/lib/contactClient";

function renderScene() {
  return render(
    <MemoryRouter>
      <ContactHubScene />
    </MemoryRouter>
  );
}

describe("ContactHubScene", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows validation errors and does not submit when fields are empty", async () => {
    const submitSpy = vi.spyOn(contactClient, "submitContactForm");
    renderScene();

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/subject is required/i)).toBeInTheDocument();
    expect(submitSpy).not.toHaveBeenCalled();
  });

  it("rejects an invalid email format", async () => {
    renderScene();

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Test User" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "not-an-email" } });
    fireEvent.change(screen.getByLabelText(/^subject$/i), { target: { value: "Hello" } });
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: "This is a long enough test message." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  it("submits successfully with valid input and shows the success state", async () => {
    vi.spyOn(contactClient, "submitContactForm").mockResolvedValueOnce(undefined);
    renderScene();

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Test User" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText(/^subject$/i), { target: { value: "Hello" } });
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: "This is a long enough test message." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(screen.getByText(/message sent/i)).toBeInTheDocument());
  });

  it("shows the server's honest error message when the submission fails", async () => {
    vi.spyOn(contactClient, "submitContactForm").mockRejectedValueOnce(
      new Error("The contact form isn't fully set up yet — the site owner needs to add email credentials.")
    );
    renderScene();

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Test User" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText(/^subject$/i), { target: { value: "Hello" } });
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: "This is a long enough test message." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/isn't fully set up yet/i)).toBeInTheDocument();
  });
});