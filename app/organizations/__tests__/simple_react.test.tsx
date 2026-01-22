import React from 'react';
import { render, screen } from '@testing-library/react';

const SimpleComponent = () => <div>Simple</div>;

describe('SimpleComponent', () => {
    it('should render', () => {
        render(<SimpleComponent />);
        expect(screen.getByText('Simple')).toBeInTheDocument();
    });
});
