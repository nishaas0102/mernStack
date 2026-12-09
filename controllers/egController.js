 const getController = (req, res) => {
    res.status(200).json({
        message:"GET CONTROLLER IS WORKING!!!!!!"});

}
 const postController = (req, res) =>{
    res.status(200).json({
        message:"POST CONTROLLER IS WORKING!!!!!!"});

}
 const putController = (req, res) => {
    res.status(200).json({
        message:"PUT CONTROLLER IS WORKING!!!!!!"});

}
 const deleteController = (req, res) =>{
    res.status(200).json({
        message:"DELETE CONTROLLER IS WORKING!!!!!!"});

}
module.exports = { getController, postController, putController, deleteController };