import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProjectCard from './ProjectCard';

describe('ProjectCard Component', () => {
  it('renders project details correctly', () => {
    render(<ProjectCard projectName="Skyline Tower" location="Downtown" status="In Progress" />);
    
    expect(screen.getByText('Skyline Tower')).toBeDefined();
    expect(screen.getByText(/Downtown/i)).toBeDefined();
    expect(screen.getByText('In Progress')).toBeDefined();
  });

  it('triggers the onUpdate function when the button is clicked', () => {
    const mockUpdate = vi.fn(); 
    render(<ProjectCard projectName="Test Project" location="Test" status="Completed" onUpdate={mockUpdate} />);
    
    const button = screen.getByRole('button', { name: /update log/i });
    fireEvent.click(button);
    
    expect(mockUpdate).toHaveBeenCalledWith('Test Project');
  });
});