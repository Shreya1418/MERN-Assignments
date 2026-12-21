show databases;
create database dkte_db;
use dkte_db;
create table students(
 rollno INT,
 name VARCHAR(20),
 email VARCHAR(50),
 city VARCHAR(15)
 );
 select * from students;
insert into students(rollno,name,email,city) values(1,"Shreya","shre12@gmail.com","Pune");
insert into students(rollno,name,email,city) values(1,"Soumya","soumya2@gmail.com","Mumbai");
SET SQL_SAFE_UPDATES = 0;
UPDATE students SET city="mumbai" WHERE rollno = 2; 
UPDATE students SET city="Pune" WHERE rollno = 1; 
SET SQL_SAFE_UPDATES = 0;
delete from students where rollno = 2;

create table products(
pid INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(20),
price DECIMAL(7,2)

);

insert into products(name,price) values("Pen",20);
insert into products(name,price) values("Pencil",5);
insert into products(name,price) values("BOOK",50);
select * from products;

create database dkte_classwork_db;
use dkte_classwork_db;
show databases;

select * from emp;

select empno,ename,sal from emp;
select empno,ename,sal,sal*0.1 AS tax from emp;

select ename,ename,sal from emp;
select ename,ename,sal from emp order by ename;

select * from emp LIMIT 5;
select * from emp LIMIT 3,5;

select * from emp order by sal desc;
select * from emp order by sal desc LIMIT 1;
select * from emp order by sal desc limit 1,1;
select * from emp where job = "CLERK" AND deptno = 20;

select empno,ename,sal,job from emp;
select dname,loc from dept;

select empno,ename,sal,job,dname,loc from emp 
inner join dept on emp.deptno = dept.deptno;

select  e.empno,e.ename,e.sal,e.job,d.deptno,d.dname,d.loc from emp e
inner join dept d on e.deptno = d.deptno;

select  empno,ename,sal,job,dept.deptno,dname,loc from emp
inner join dept on emp.deptno = dept.deptno;

select  e.empno,e.ename,e.sal,e.job,d.deptno,d.dname,d.loc from emp e
inner join dept d on e.deptno = d.deptno order by e.deptno;




