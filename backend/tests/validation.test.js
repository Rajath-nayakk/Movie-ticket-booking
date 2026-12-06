const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { validateBooking } = require("../middleware/validation");

function mockRes() {
  const res = { statusCode: 200, body: null };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (payload) => {
    res.body = payload;
    return res;
  };
  return res;
}

describe("Movie Ticket Booking Validation Middleware", () => {
  it("rejects missing body and non-array seat_numbers on /book-tickets", () => {
    let nextCalled = false;
    const resMissing = mockRes();
    validateBooking({ path: "/book-tickets", body: undefined }, resMissing, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(resMissing.statusCode, 400);

    const resStringSeats = mockRes();
    validateBooking(
      { path: "/book-tickets", body: { user_id: 1, show_id: 2, seat_numbers: "A1" } },
      resStringSeats,
      () => {
        nextCalled = true;
      }
    );
    assert.equal(nextCalled, false);
    assert.equal(resStringSeats.statusCode, 400);
  });

  it("allows valid /lock-seats, /book-tickets, and /cancel-booking payloads", () => {
    let nextCount = 0;
    validateBooking(
      { path: "/lock-seats", body: { show_id: 2, seat_numbers: ["A1", "A2"] } },
      mockRes(),
      () => nextCount++
    );
    validateBooking(
      { path: "/book-tickets", body: { user_id: 1, show_id: 2, seat_numbers: ["A1"] } },
      mockRes(),
      () => nextCount++
    );
    validateBooking(
      { path: "/cancel-booking", body: { booking_id: "bk-123" } },
      mockRes(),
      () => nextCount++
    );
    assert.equal(nextCount, 3);

    const badCancel = mockRes();
    validateBooking({ path: "/cancel-booking", body: {} }, badCancel, () => nextCount++);
    assert.equal(badCancel.statusCode, 400);
  });
});
