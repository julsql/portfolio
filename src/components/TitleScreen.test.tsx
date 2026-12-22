import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "../i18n";
import { SITE_LINKS } from "../data/projects";
import TitleScreen from "./TitleScreen";

const setup = () => {
  const onStart = vi.fn();
  render(<TitleScreen onStart={onStart} onToggleLang={vi.fn()} muted onToggleMute={vi.fn()} />);
  return onStart;
};

afterEach(cleanup);

describe("TitleScreen site links", () => {
  it("renders a real link to every project website", () => {
    setup();
    for (const { name, url } of SITE_LINKS) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(url);
    }
  });

  it("does not start the game when a link is clicked or activated", () => {
    const onStart = setup();
    const link = screen.getByRole("link", { name: SITE_LINKS[0].name });
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    fireEvent.keyDown(link, { key: "Enter" });
    expect(onStart).not.toHaveBeenCalled();
    fireEvent.keyDown(window.document.body, { key: "Enter" });
    expect(onStart).toHaveBeenCalledTimes(1);
  });
});
