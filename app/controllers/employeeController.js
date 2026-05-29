const Employee = require("../models/employee");

class EmployeeController {

 // 1. IT Department Employees
    async itEmployees(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        department: "IT"
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 2. Salary > 50000
    async salaryGreaterThan50k(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        salary: {
                            $gt: 50000
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 3. Active Employees
    async activeEmployees(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        status: "Active"
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 4. Age Between 25-35
    async ageBetween25And35(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        age: {
                            $gte: 25,
                            $lte: 35
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 5. Kolkata Salary Above 40000
    async kolkataSalaryAbove40k(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        city: "Kolkata",
                        salary: {
                            $gt: 40000
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 6. Count Employee Department Wise
    async departmentWiseCount(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: {
                            $sum: 1
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 7. Total Salary Department Wise
    async departmentTotalSalary(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalSalary: {
                            $sum: "$salary"
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 8. Average Salary Department Wise
    async departmentAverageSalary(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        averageSalary: {
                            $avg: "$salary"
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 9. Maximum Salary Department Wise
    async departmentMaxSalary(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        maxSalary: {
                            $max: "$salary"
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }


    // 10. Minimum Salary Department Wise
    async departmentMinSalary(req, res, next) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        minSalary: {
                            $min: "$salary"
                        }
                    }
                }
            ]);

            res.status(200).json(data);

        } catch (error) {
            next(error);
        }
    }




  // 11. Total Employees City Wise
async cityWiseCount(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$city",
                    totalEmployees: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 12. Departments Having More Than 5 Employees
async departmentsMoreThan5Employees(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    totalEmployees: { $sum: 1 }
                }
            },
            {
                $match: {
                    totalEmployees: { $gt: 5 }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 13. Salary Ascending
async salaryAsc(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    salary: 1
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 14. Salary Descending
async salaryDesc(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    salary: -1
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 15. Age Descending
async ageDesc(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    age: -1
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 16. Department Then Salary Desc
async departmentSalaryDesc(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    department: 1,
                    salary: -1
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 17. Top 5 Highest Salary
async top5Salary(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    salary: -1
                }
            },
            {
                $limit: 5
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 18. First 10 Employees
async first10Employees(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $limit: 10
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 19. Top 3 Youngest Employees
async top3Youngest(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    age: 1
                }
            },
            {
                $limit: 3
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 20. Skip First 5 Employees
async skipFirst5(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $skip: 5
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}
  async createEmployee(req, res, next) {



    try {

        console.log("BODY:", req.body);

        const Employee = await employee.findOneAndUpdate(

            {
                name: req.body.name
            },

            {
                $set: {
                    _id:req.body._id,
                    name: req.body.name,
                    category: req.body.category,
                    price: req.body.price,
                    quantity: req.body.quantity
                }
            },

            {
                new: true,
                upsert: true
            }
        );

        res.status(201).json({
            success: true,
            message: "Employee created successfully",
            data: Employee
        });

    } catch (error) {

        next(error);
    }
}


  // GET ALL EmployeeS


// async getEmployees(req, res,next) {
//     try {
//       const Employees = await Employee.find();

//       res.status(200).json({
//         success: true,

//         count: Employees.length,

//         data: Employees,
//       });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   }


// 21. Page 2 (Page Size 10)
async page2(req, res, next) {
    try {

        const data = await Employee.aggregate([
            { $skip: 10 },
            { $limit: 10 }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 22. Page 3 (Page Size 20)
async page3(req, res, next) {
    try {

        const data = await Employee.aggregate([
            { $skip: 40 },
            { $limit: 20 }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 23. Bonus = 10% Salary
async addBonus(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $addFields: {
                    bonus: {
                        $multiply: ["$salary", 0.10]
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 24. Annual Salary
async annualSalary(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $addFields: {
                    annualSalary: {
                        $multiply: ["$salary", 12]
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 25. Salary Category
async salaryCategory(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $addFields: {
                    salaryCategory: {
                        $switch: {
                            branches: [
                                {
                                    case: { $gt: ["$salary", 70000] },
                                    then: "High"
                                },
                                {
                                    case: {
                                        $and: [
                                            { $gte: ["$salary", 40000] },
                                            { $lte: ["$salary", 70000] }
                                        ]
                                    },
                                    then: "Medium"
                                }
                            ],
                            default: "Low"
                        }
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 26. Employee Label
async employeeLabel(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $addFields: {
                    employeeLabel: {
                        $concat: [
                            "$name",
                            " - ",
                            "$department",
                            " Department"
                        ]
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 27. Random 5 Employees
async random5Employees(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sample: {
                    size: 5
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 28. Random 3 IT Employees
async random3ITEmployees(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $match: {
                    department: "IT"
                }
            },
            {
                $sample: {
                    size: 3
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 29. Top 5 Departments By Average Salary
async topDepartmentsAverageSalary(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $match: {
                    status: "Active"
                }
            },
            {
                $group: {
                    _id: "$department",
                    averageSalary: {
                        $avg: "$salary"
                    }
                }
            },
            {
                $sort: {
                    averageSalary: -1
                }
            },
            {
                $limit: 5
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 30. Department Report
async departmentReport(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    totalEmployees: {
                        $sum: 1
                    },
                    totalSalary: {
                        $sum: "$salary"
                    },
                    averageSalary: {
                        $avg: "$salary"
                    },
                    maxSalary: {
                        $max: "$salary"
                    },
                    minSalary: {
                        $min: "$salary"
                    }
                }
            },
            {
                $sort: {
                    averageSalary: -1
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}   


// 31. Second Highest Salary Employee
async secondHighestSalary(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $sort: {
                    salary: -1
                }
            },
            {
                $skip: 1
            },
            {
                $limit: 1
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 32. Employees Joined Current Year
async currentYearJoined(req, res, next) {
    try {

        const currentYear = new Date().getFullYear();

        const data = await Employee.aggregate([
            {
                $addFields: {
                    joiningYear: {
                        $year: {
                            $toDate: "$joiningDate"
                        }
                    }
                }
            },
            {
                $match: {
                    joiningYear: currentYear
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 33. Department Wise Employee Names Array
async departmentEmployeeArray(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    employees: {
                        $push: "$name"
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 34. City Wise Average Salary > 50000
async cityAverageSalaryAbove50k(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$city",
                    averageSalary: {
                        $avg: "$salary"
                    }
                }
            },
            {
                $match: {
                    averageSalary: {
                        $gt: 50000
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 35. Top 3 Departments Having Maximum Employees
async top3Departments(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    totalEmployees: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    totalEmployees: -1
                }
            },
            {
                $limit: 3
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 36. Experience Years
async experienceYears(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $addFields: {
                    experienceYears: {
                        $dateDiff: {
                            startDate: {
                                $toDate: "$joiningDate"
                            },
                            endDate: "$$NOW",
                            unit: "year"
                        }
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 37. Duplicate Employee Names
async duplicateNames(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$name",
                    count: {
                        $sum: 1
                    }
                }
            },
            {
                $match: {
                    count: {
                        $gt: 1
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 38. Departments Average Salary > 60000
async highAverageDepartments(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    averageSalary: {
                        $avg: "$salary"
                    }
                }
            },
            {
                $match: {
                    averageSalary: {
                        $gt: 60000
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 39. Random Employee From Every Department
async randomEmployeePerDepartment(req, res, next) {
    try {

        const data = await Employee.aggregate([
            {
                $group: {
                    _id: "$department",
                    employee: {
                        $first: "$$ROOT"
                    }
                }
            }
        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}


// 40. Employee Dashboard Report
async dashboardReport(req, res, next) {
    try {

        const data = await Employee.aggregate([

            {
                $match: {
                    status: "Active"
                }
            },

            {
                $group: {
                    _id: "$department",

                    totalEmployees: {
                        $sum: 1
                    },

                    averageSalary: {
                        $avg: "$salary"
                    },

                    totalSalary: {
                        $sum: "$salary"
                    }
                }
            },

            {
                $addFields: {
                    averageSalary: {
                        $round: ["$averageSalary", 2]
                    }
                }
            },

            {
                $sort: {
                    averageSalary: -1
                }
            },

            {
                $limit: 10
            }

        ]);

        res.status(200).json(data);

    } catch (error) {
        next(error);
    }
}

async createEmployee(req, res, next) {

    try {

        const employee = await Employee.create({
            name: req.body.name,
            department: req.body.department,
            salary: req.body.salary,
            age: req.body.age,
            city: req.body.city,
            joiningDate: req.body.joiningDate,
            status: req.body.status
        });

        res.status(201).json({
            success: true,
            message: "Employee created successfully",
            data: employee
        });

    } catch (error) {

        next(error);
    }
}


async getEmployee(req, res, next) {
    try {

        const employees = await Employee.find();

        res.status(200).json({
            success: true,
            count: employees.length,
            data: employees
        });

    } catch (error) {
        next(error);
    }
}
//   async getEmployees(req, res,next) {
//     try {
//       let queryObj = {};

//         // SEARCH
//         if (req.query.search) {
//             queryObj.name = {
//                 $regex: req.query.search,
//                 $options: 'i'
//             };
//         }

//         // CATEGORY
//         if (req.query.category) {
//             queryObj.category = req.query.category;
//         }

//         // PRICE FILTER
//         if (req.query.minPrice || req.query.maxPrice) {

//             queryObj.price = {};

//             if (req.query.minPrice) {
//                 queryObj.price.$gte = Number(req.query.minPrice);
//             }

//             if (req.query.maxPrice) {
//                 queryObj.price.$lte = Number(req.query.maxPrice);
//             }
//         }

//         // quantity
//         if (req.query.inquantity === 'true') {
//             queryObj.quantity = { $gt: 0 };
//         }

//         // PAGINATION
//         const page = Number(req.query.page) || 1;
//         const limit = Number(req.query.limit) || 5;

//         const skip = (page - 1) * limit;

//         // SORTING
//         let sortOption = {};

//         if (req.query.sort === 'low') {
//             sortOption.price = 1;
//         }

//         if (req.query.sort === 'high') {
//             sortOption.price = -1;
//         }

//         const Employees = await employee.find(queryObj)
//             .sort(sortOption)
//             .skip(skip)
//             .limit(limit);

//         res.status(200).json({
//             success: true,
//             total: Employees.length,
//             Employees
//         });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   }

  // GET SINGLE Employee


// async getSingleEmployee(req, res,next) {
//     try {
//       const Employee = await Employee.findById(req.params.id);

//       if (!Employee) {
//         return res.status(404).json({
//           success: false,

//           message: "Employee not found",
//         });
//       }

//       res.status(200).json({
//         success: true,

//         data: Employee,
//       });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   } 




// তুমি এখানে findById() ব্যবহার করেছো।
// এখন যদি MongoDB operator ব্যবহার করে same কাজ করতে চাও তাহলে $eq operator ব্যবহার করতে পারো।


//   async getSingleEmployee(req, res, next) {

//     try {

//         const Employee = await employee.findOne({
//             _id: { $eq: req.params.id }
//         });

//         if (!Employee) {

//             return res.status(404).json({
//                 success: false,
//                 message: "Employee not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             data: Employee
//         });

//     } catch (error) {

//         next(error);
//     }
// }

  // UPDATE Employee


//  async updateEmployee(req, res,next) {
//     try {
//       const Employee = await Employee.findByIdAndUpdate(
//         req.params.id,

//         req.body,

//         {
//           new: true,
//           runValidators: true,
//         },
//       );

//       if (!Employee) {
//         return res.status(404).json({
//           success: false,

//           message: "Employee not found",
//         });
//       }

//       res.status(200).json({
//         success: true,

//         message: "Employee updated successfully",

//         data: Employee,
//       });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   }




  async updateEmployee(req, res,next) {
    try {
      const Employee = await employee.findByIdAndUpdate(
            req.params.id,
            {
                $set: req.body
            },
            {
                new: true
            }
        );

        // res.status(200).json({
        //     success: true,
        //     Employee
        // });

      if (!Employee) {
        return res.status(404).json({
          success: false,

          message: "Employee not found",
        });
      }

      res.status(200).json({
        success: true,

        message: "Employee updated successfully",

        data: Employee,
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     message: error.message
      // });

      next(error);
    }
  }





//   DELETE Employee

async deleteEmployee(req, res ,next) {
    try {
      const Employee = await Employee.findByIdAndDelete(req.params.id);

      if (!Employee) {
        return res.status(404).json({
          success: false,

          message: "Employee not found",
        });
      }

      res.status(200).json({
        success: true,

        message: "Employee deleted successfully",
      });
    } catch (error) {
      // res.status(500).json({

      //     success: false,

      //     // message: error.message
      // });

      // ///////use error middleware

      next(error);
    }
  } 



}


module.exports = new EmployeeController();
