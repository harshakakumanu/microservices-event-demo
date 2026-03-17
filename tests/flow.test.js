import test from 'node:test';
import assert from 'node:assert/strict';

function createOrder() {
  return {
    type: 'order.created',
    source: 'order-service',
    payload: {
      orderId: 'ord-1001',
      sku: 'sku-running-jacket',
      quantity: 1,
      customerEmail: 'buyer@example.com'
    }
  };
}

function handleOrderCreated(event) {
  return {
    reservationId: `res-${event.payload.orderId}`,
    status: 'reserved',
    sku: event.payload.sku,
    quantity: event.payload.quantity
  };
}



};
uantity: event.payload.quantity
ad.orderId}`,
<'EOF'
nt.payload.customerEmail,
    subject: 'Order received',
    message: `Your order ${event.payload.orderId} is now being processed.`
  };
}

test('event flow creates reservation antest('event flow creates reservation antest('event flow creates reservation antest('event flow creates reservation antest('event flow creates reservation antest('event flow creates reservation antest('event flow createequal(reservation.status, 'reserved');
  assert.match(notification.message, /ord-1001/);
  assert.equal(notification.to, 'buyer@example.com');
});
