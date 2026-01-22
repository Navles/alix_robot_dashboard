const nextJest = require('next/jest')

const createJestConfig = nextJest({
    // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
    dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    testEnvironment: 'jest-environment-jsdom',
    moduleNameMapper: {
        // Handle module aliases (this will be automatically configured for you soon)
        '^@/(.*)$': '<rootDir>/$1',
        '^lucide-react$': '<rootDir>/__mocks__/lucide-react.js',
    },
    transformIgnorePatterns: [
        '/node_modules/(?!(lucide-react)/)',
    ],
    collectCoverageFrom: [
        'app/organizations/**/*.{ts,tsx}',
        '!app/organizations/**/index.{ts,tsx}',
        '!**/node_modules/**',
    ],
    coverageThreshold: {
        global: {
            branches: 95,
            functions: 95,
            lines: 95,
            statements: 95,
        },
    },
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig)
