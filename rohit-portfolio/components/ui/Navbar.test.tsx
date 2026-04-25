import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from './Navbar';
import * as useActiveSectionModule from '@/hooks/useActiveSection';

// Mock the useActiveSection hook
vi.mock('@/hooks/useActiveSection', () => ({
  useActiveSection: vi.fn(() => 'hero'),
}));

describe('Navbar', () => {
  beforeEach(() => {
    vi.mocked(useActiveSectionModule.useActiveSection).mockReturnValue('hero');
  });

  it('hamburger button toggles overlay visibility', () => {
    render(<Navbar />);

    // Initially, the mobile menu should not be visible
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Click the hamburger button
    const hamburger = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(hamburger);

    // Mobile menu should now be visible
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click again to close
    const closeButton = screen.getByRole('button', { name: /close menu/i });
    fireEvent.click(closeButton);

    // Mobile menu should be hidden again
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('active link has aria-current="page"', () => {
    vi.mocked(useActiveSectionModule.useActiveSection).mockReturnValue('about');

    render(<Navbar />);

    // Find all links named "About" — desktop and possibly mobile
    const aboutLinks = screen.getAllByRole('link', { name: /^about$/i });
    // At least one should have aria-current="page"
    const activeLink = aboutLinks.find(
      (link) => link.getAttribute('aria-current') === 'page'
    );
    expect(activeLink).toBeDefined();
    expect(activeLink).toHaveAttribute('aria-current', 'page');
  });

  it('non-active links do not have aria-current', () => {
    vi.mocked(useActiveSectionModule.useActiveSection).mockReturnValue('hero');

    render(<Navbar />);

    // "About" is not the active section, so its links should not have aria-current
    const aboutLinks = screen.getAllByRole('link', { name: /^about$/i });
    aboutLinks.forEach((link) => {
      expect(link).not.toHaveAttribute('aria-current');
    });
  });

  it('clicking a nav link closes the mobile menu', () => {
    render(<Navbar />);

    // Open the mobile menu
    const hamburger = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(hamburger);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click a link in the mobile menu
    const dialog = screen.getByRole('dialog');
    const mobileAboutLink = dialog.querySelector('a[href="#about"]');
    if (mobileAboutLink) {
      fireEvent.click(mobileAboutLink);
    }

    // Mobile menu should close
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
