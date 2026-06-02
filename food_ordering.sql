-- Requirements :
-- 1. Store food data
-- 2. 

-- create tables

create table customers(
    customer_id serial primary key,
    customer_name varchar(20) not null,
    phone varchar(20) not null,
    address varchar(30) not null
);

create table restaurants(
    restaurant_id serial primary key,
    restaurant_name varchar(20) not null,
    location varchar(20) not null,
    opening_hours TIME not null,
    closing_hours TIME not null
);

create table delivery_partners(
    delivery_partner_id serial primary key,
    partner_name varchar(20) not null,
    phone varchar(20) not null,
    vehicle varchar(20) not null
);

create table orders(
    order_id serial primary key,
    customer_id int not null,
    restaurant_id int not null,
    partner_id int not null,
    total_price int not null,
    status varchar(20),

    foreign key (customer_id) references customers(customer_id),
    foreign key (restaurant_id) references restaurants(restaurant_id),
    foreign key (partner_id) references delivery_partners(delivery_partner_id)
);

create table menu_items(
    item_id serial primary key,
    item_name varchar(30),
    price int not null,
    restaurant_id int not null,

    foreign key (restaurant_id) references restaurants(restaurant_id)
);

create table order_items(
    order_id int not null,
    item_id int not null,
    restaurant_id int not null,
    quantity int not null,

    PRIMARY KEY (order_id, item_id),

    foreign key (order_id) references orders(order_id),
    foreign key (item_id) references menu_items(item_id),
    foreign key (restaurant_id) references restaurants(restaurant_id)
);

create table payments(
    payment_id serial primary key,
    customer_id INT not null,
    order_id int not null,
    payment_mode varchar(20) not null,
    amount int not null,
    cur_date timestamp default current_timestamp,

    foreign key (customer_id) references customers(customer_id),
    foreign key (order_id) references orders(order_id)
);


-- Insertion 

INSERT INTO customers (customer_name, phone, address) VALUES
('Madhusree', '9876543210', 'Coimbatore'),
('Harshini', '9876543211', 'Erode'),
('Mathumitha', '9876543212', 'Salem'),
('Santhiya', '9876555555', 'Chennai');

INSERT INTO restaurants (restaurant_name, location, opening_hours, closing_hours) VALUES
('A2B', 'Coimbatore', '08:00:00', '22:00:00'),
('Junior Kuppanna', 'Erode', '10:00:00', '23:00:00'),
('Grill House', 'Coimbatore', '09:00:00', '23:00:00');

INSERT INTO delivery_partners (partner_name, phone, vehicle) VALUES
('Santhiya', '9876543213', 'Scooter'),
('Praveen', '9876543214', 'Bike'),
('Deepak', '9876543215', 'Scooter');

INSERT INTO orders (customer_id, restaurant_id, partner_id, total_price, status) VALUES
(1, 1, 1, 250, 'Delivered'),
(2, 2, 2, 180, 'Pending'),
(3, 1, 3, 320, 'Delivered');

INSERT INTO menu_items (item_name, price, restaurant_id) VALUES
('Dosa', 80, 1),
('Idli', 40, 1),
('Chicken Biryani', 180, 2);

INSERT INTO order_items (order_id, item_id, restaurant_id, quantity) VALUES
(1, 1, 1, 2),
(2, 3, 2, 1),
(3, 2, 1, 4);

INSERT INTO payments (customer_id, order_id, payment_mode, amount) VALUES
(1, 1, 'UPI', 250),
(2, 2, 'Card', 180),
(3, 3, 'Cash', 320);

-- display

SELECT * FROM customers;
SELECT * FROM restaurants;
SELECT * FROM delivery_partners;
SELECT * FROM orders;
SELECT * FROM menu_items;
SELECT * FROM order_items;
SELECT * FROM payments;


INSERT INTO menu_items
(item_name, price, restaurant_id, category)
VALUES
('Masala Dosa', 100, 1, 'Veg'),
('Poori Masala', 90, 1, 'Veg'),
('Veg Fried Rice', 140, 1, 'Veg'),
('Paneer Butter Masala', 220, 1, 'Veg'),
('Chicken Fried Rice', 190, 2, 'Non-Veg'),
('Mutton Biryani', 280, 2, 'Non-Veg'),
('Chicken 65', 170, 2, 'Non-Veg'),
('Grilled Chicken', 250, 3, 'Non-Veg'),
('Veg Noodles', 130, 3, 'Veg'),
('Fish Fry', 230, 3, 'Non-Veg');


INSERT INTO restaurants
(restaurant_name, location, opening_hours, closing_hours)
VALUES
('Annapoorna', 'Coimbatore', '07:00:00', '22:00:00'),
('Sree Anandhas', 'Coimbatore', '08:00:00', '22:30:00'),
('KFC', 'Chennai', '10:00:00', '23:00:00'),
('Dominos Pizza', 'Salem', '11:00:00', '23:30:00'),
('Burger King', 'Erode', '10:00:00', '23:00:00'),
('Hotel Aryaas', 'Tiruppur', '07:00:00', '22:00:00'),
('Barbeque Nation', 'Coimbatore', '12:00:00', '23:00:00'),
('SS Hyderabad Biryani', 'Chennai', '11:00:00', '23:30:00');


INSERT INTO menu_items
(item_name, price, restaurant_id, category)
VALUES
-- Annapoorna (4)
('Pongal', 80, 4, 'Veg'),
('Medu Vada', 30, 4, 'Veg'),
('South Indian Meals', 180, 4, 'Veg'),

-- Sree Anandhas (5)
('Ghee Roast Dosa', 120, 5, 'Veg'),
('Mini Tiffin', 150, 5, 'Veg'),
('Chappathi Kurma', 100, 5, 'Veg'),

-- KFC (6)
('Zinger Burger', 199, 6, 'Non-Veg'),
('Chicken Bucket', 499, 6, 'Non-Veg'),
('French Fries', 99, 6, 'Veg'),

-- Dominos Pizza (7)
('Margherita Pizza', 249, 7, 'Veg'),
('Farmhouse Pizza', 399, 7, 'Veg'),
('Chicken Dominator Pizza', 549, 7, 'Non-Veg'),

-- Burger King (8)
('Whopper Burger', 229, 8, 'Non-Veg'),
('Veg Whopper', 199, 8, 'Veg'),
('Peri Peri Fries', 119, 8, 'Veg'),

-- Hotel Aryaas (9)
('Veg Meals', 160, 9, 'Veg'),
('Parotta Kurma', 110, 9, 'Veg'),
('Mushroom Fried Rice', 170, 9, 'Veg'),

-- Barbeque Nation (10)
('BBQ Chicken', 350, 10, 'Non-Veg'),
('Grilled Fish', 420, 10, 'Non-Veg'),
('Paneer Tikka', 280, 10, 'Veg'),

-- SS Hyderabad Biryani (11)
('Chicken Dum Biryani', 260, 11, 'Non-Veg'),
('Mutton Dum Biryani', 340, 11, 'Non-Veg'),
('Egg Biryani', 190, 11, 'Non-Veg');


