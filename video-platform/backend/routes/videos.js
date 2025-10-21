const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');

// Route to publish a new video
router.post('/publish', videoController.publishVideo);

// Route to like a video
router.post('/:id/like', videoController.likeVideo);

// Route to comment on a video
router.post('/:id/comment', videoController.commentOnVideo);

// Route to get a specific video
router.get('/:id', videoController.getVideo);

// Route to get all videos for a user
router.get('/user/:userId', videoController.getUserVideos);

module.exports = router;