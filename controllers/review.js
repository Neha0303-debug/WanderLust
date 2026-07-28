const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
module.exports.createReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let review = await new Review(req.body.review);
    review.author = req.user._id;
    console.log(review.author);
     listing.reviews.push(review);
    await review.save();
    await listing.save();
    req.flash("success", "New review created");
    res.redirect(`/listings/${req.params.id}`);
}

module.exports.destroyReview = async (req, res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull : {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted");
    res.redirect(`/listings/${id}`);
   
}