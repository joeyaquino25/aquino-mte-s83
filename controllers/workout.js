const Workout = require("../models/Workout");

// Add Workout
module.exports.addWorkout = (req, res) => {
  const newWorkout = new Workout({
    userId: req.user.id,
    name: req.body.name,
    duration: req.body.duration, 
    status: "Pending"
  });

  newWorkout.save()
    .then(savedWorkout => {
      return res.status(201).send({
        message: "Workout added successfully",
        workout: savedWorkout
      });
    })
    .catch(saveErr => {
      console.error("Error in saving the workout:", saveErr);
      return res.status(500).send({
        error: "Failed to save the workout"
      });
    });
};

// Get My Workouts
module.exports.getMyWorkouts = (req, res) => {
  Workout.find({ userId: req.user.id })
    .then(workouts => {
      return res.status(200).send({
        workouts: workouts
      });
    })
    .catch(err => {
      console.error("Error in fetching workouts:", err);
      return res.status(500).send({
        error: "Failed to fetch workouts"
      });
    });
};

// Update Workout
module.exports.updateWorkout = (req, res) => {
  const updatedWorkout = {
    name: req.body.name,
    duration: req.body.duration
  };

  Workout.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    updatedWorkout,
    { new: true }
  )
    .then(result => {
      if (!result) {
        return res.status(404).send({
          error: "Workout not found"
        });
      }

      return res.status(200).send({
        message: "Workout updated successfully",
        workout: result
      });
    })
    .catch(err => {
      console.error("Error in updating workout:", err);
      return res.status(500).send({
        error: "Failed to update workout"
      });
    });
};


// Delete Workout
module.exports.deleteWorkout = (req, res) => {
  Workout.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
    .then(deletedWorkout => {
      if (!deletedWorkout) {
        return res.status(404).send({
          error: "Workout not found"
        });
      }

      return res.status(200).send({
        message: "Workout deleted successfully",
        workout: deletedWorkout
      });
    })
    .catch(err => {
      console.error("Error in deleting workout:", err);
      return res.status(500).send({
        error: "Failed to delete workout"
      });
    });
};


// Complete Workout Status
module.exports.completeWorkoutStatus = (req, res) => {
  Workout.findOne({ _id: req.params.id, userId: req.user.id })
    .then(result => {
      if (!result) {
        return res.status(404).send({
          error: "Workout not found"
        });
      }

      if (result.status === "Pending") {
        result.status = "Completed";
      }

      return result.save();
    })
    .then(updatedWorkout => {
      return res.status(200).send({
        message: "Workout completed!",
        workout: updatedWorkout
      });
    })
    .catch(err => {
      console.error("Error in completing workout status:", err);
      return res.status(500).send({
        error: "Failed to update workout status"
      });
    });
};