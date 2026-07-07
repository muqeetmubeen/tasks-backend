import prisma from "../config/db.js";


export const createTaskController  =  async(req, res) => {
  try {
    const {title,description} = req.body;

    if(!title || !description){
      return res.status(400).json({message:"All fields are requried"})
    }

    const tasks = await prisma.task.create({
      data:{
        title,
        description,
        userId : req.user.id
      }
    })
    return res.status(200).json({message:"Task Created Successfully",tasks})


  } catch (error) {
    console.log(error);
    
    return res.status(500).json({message:"Somthing went wrong"})

  }
};


export const updateTaskController  =  async(req, res) => {
  try {
     const {id} = req.params;

    const {title,description} = req.body;

    if(!title || !description){
      return res.status(400).json({message:"All fields are requried"})
    }
    
    const taskId = await prisma.task.findUnique({
      where:{id:Number(id)}
    })
       
    if(!taskId){
      return res.status(404).json({message:"Task not found with this id"})
    }
    
    const updateTask = await prisma.task.update({
      where:{id:Number(id)},
      data:{
        title,
        description
      }
    })

    return res.status(200).json({message:"Task updated Successfully",updateTask})


  } catch (error) {
    console.log(error);
    
    return res.status(500).json({message:"Somthing went wrong"})

  }
};

export const deleteTaskController = async(req,res)=>{
  try {
    const deleteTask = await prisma.task.delete({
      where:{id:Number(req.params.id)}
    })

    return res.status(200).json({message:"Task deleted successfully",deleteTask})
  } catch (error) {
    return res.status(500).json({message:"Somthing went wrong"})
  }
}

export const getALLTaskController = async(req,res)=>{
  try {
    const tasks = await prisma.task.findMany({
      where:{userId:req.user.id}
    })

    return res.status(200).json({message:"Task fetched successfully",tasks})
  } catch (error) {
    console.log(error);
    
    return res.status(500).json({message:"Somthing went wrong"})
  }
}



















/*export const updateTask = (req, res) => {
  res.json({ message: "Task Updated" });
};

export const deleteTask = (req, res) => {
  res.json({ message: "Task Deleted" });
};

export const getAllTasks = (req, res) => {
  res.json({ message: "All Tasks" });
};*/