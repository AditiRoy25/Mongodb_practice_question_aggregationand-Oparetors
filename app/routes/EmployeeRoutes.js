const express = require('express');

const router = express.Router();

const EmployeeController = require('../controllers/employeeController');


// =================== MATCH ===================

router.get('/match/it', EmployeeController.itEmployees);

router.get('/match/salary-greater', EmployeeController.salaryGreaterThan50k);

router.get('/match/active', EmployeeController.activeEmployees);

router.get('/match/age-range', EmployeeController.ageBetween25And35);

router.get('/match/kolkata-salary', EmployeeController.kolkataSalaryAbove40k);


// =================== GROUP ===================

router.get('/group/department-count', EmployeeController.departmentWiseCount);

router.get('/group/department-total-salary', EmployeeController.departmentTotalSalary);

router.get('/group/department-average-salary', EmployeeController.departmentAverageSalary);

router.get('/group/department-max-salary', EmployeeController.departmentMaxSalary);

router.get('/group/department-min-salary', EmployeeController.departmentMinSalary);

router.get('/group/city-count', EmployeeController.cityWiseCount);

router.get('/group/more-than-5-employees', EmployeeController.departmentsMoreThan5Employees);


// =================== SORT ===================

router.get('/sort/salary-asc', EmployeeController.salaryAsc);

router.get('/sort/salary-desc', EmployeeController.salaryDesc);

router.get('/sort/age-desc', EmployeeController.ageDesc);

router.get('/sort/department-salary', EmployeeController.departmentSalaryDesc);


// =================== LIMIT ===================

router.get('/limit/top-5-salary', EmployeeController.top5Salary);

router.get('/limit/first-10', EmployeeController.first10Employees);

router.get('/limit/top-3-youngest', EmployeeController.top3Youngest);


// =================== SKIP ===================

router.get('/skip/first-5', EmployeeController.skipFirst5);

router.get('/pagination/page-2', EmployeeController.page2);

router.get('/pagination/page-3', EmployeeController.page3);


// =================== ADD FIELDS ===================

router.get('/addfields/bonus', EmployeeController.addBonus);

router.get('/addfields/annual-salary', EmployeeController.annualSalary);

router.get('/addfields/salary-category', EmployeeController.salaryCategory);

router.get('/addfields/employee-label', EmployeeController.employeeLabel);


// =================== SAMPLE ===================

router.get('/sample/random-5', EmployeeController.random5Employees);

router.get('/sample/random-it-3', EmployeeController.random3ITEmployees);


// =================== MIXED ===================

router.get('/report/top-departments', EmployeeController.topDepartmentsAverageSalary);

router.get('/report/department-report', EmployeeController.departmentReport);


// =================== ADVANCED ===================

router.get('/advanced/second-highest-salary', EmployeeController.secondHighestSalary);

router.get('/advanced/current-year-join', EmployeeController.currentYearJoined);

router.get('/advanced/department-employee-array', EmployeeController.departmentEmployeeArray);

router.get('/advanced/city-average-salary', EmployeeController.cityAverageSalaryAbove50k);

router.get('/advanced/top-3-departments', EmployeeController.top3Departments);

router.get('/advanced/experience-years', EmployeeController.experienceYears);

router.get('/advanced/duplicate-names', EmployeeController.duplicateNames);

router.get('/advanced/high-average-departments', EmployeeController.highAverageDepartments);

router.get('/advanced/random-employee-department', EmployeeController.randomEmployeePerDepartment);

router.get('/advanced/dashboard', EmployeeController.dashboardReport);


router.post(
    '/',
    EmployeeController.createEmployee
);




// GET ALL Employee
router.get(
    '/',
    EmployeeController.getEmployee
);


// // GET SINGLE Employee
// router.get(
//     '/:id',
//     EmployeeController.getSingleEmployee
// );


// UPDATE Employee
router.put(
    '/:id',
    EmployeeController.updateEmployee
);


// DELETE Employee
router.delete(
    '/:id',
    EmployeeController.deleteEmployee
);



module.exports = router;