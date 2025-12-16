import { logger } from '../src/middlewares/logger.js';
import { jest, describe, it, expect, beforeEach } from '@jest/globals';

describe('logger middleware', () => {
    it('logs request method and url and calls next()', () => {
        const req = {
            method: 'GET',
            url: '/test'
        };

        const res = {};
        const next = jest.fn();

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        logger(req, res, next);

        expect(consoleSpy).toHaveBeenCalledWith(
            'Requested: GET, URL: /test'
        );
        expect(next).toHaveBeenCalledTimes(1);

        consoleSpy.mockRestore();
    });
});

