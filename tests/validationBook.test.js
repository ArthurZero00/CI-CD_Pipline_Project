import { validateBook } from '../src/middlewares/validationBook.js';
import { jest, describe, it, expect, beforeEach } from '@jest/globals';

describe('validateBook middleware', () => {

    let req;
    let res;
    let next;

    beforeEach(() => {
        req = { body: {} };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        next = jest.fn();
    });

    it('calls next() for valid input', () => {
        req.body = {
            title: 'Clean Code',
            author: 'Robert Martin',
            year: 2008
        };

        validateBook(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
    });

    it('returns 400 if title is missing or empty', () => {
        req.body = {
            title: '',
            author: 'Author',
            year: 2020
        };

        validateBook(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: 'Invalid input: all values are required.'
        });
        expect(next).not.toHaveBeenCalled();
    });

    it('returns 400 if author is missing or empty', () => {
        req.body = {
            title: 'Book',
            author: '   ',
            year: 2020
        };

        validateBook(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: 'Invalid input: all values are required.'
        });
        expect(next).not.toHaveBeenCalled();
    });

    it('returns 400 if year is not a number', () => {
        req.body = {
            title: 'Book',
            author: 'Author',
            year: '2020'
        };

        validateBook(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: 'Invalid input: all values are required.'
        });
        expect(next).not.toHaveBeenCalled();
    });

    it('returns 400 if year is negative', () => {
        req.body = {
            title: 'Book',
            author: 'Author',
            year: -1
        };

        validateBook(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: 'Year is not valid!'
        });
        expect(next).not.toHaveBeenCalled();
    });
});

