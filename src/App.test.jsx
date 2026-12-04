// Эталонный набор тестов (Vitest + Testing Library).
// Запуск: npm test
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App.jsx';
