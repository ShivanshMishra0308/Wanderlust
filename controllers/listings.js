const Listing = require("../models/listing");

//Index Route
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index", { allListings });
};
//New Route
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};
//Show Route
module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
  .populate({path: "reviews", populate: { path: "author" }})
  .populate("owner");
  if(!listing){
    req.flash("error", "listing you requested does not exist");
    return res.redirect("/listings");
  }
  res.render("listings/show", { listing });
};
//Create Route
module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  await newListing.save();
  req.flash("success", "Successfully made a new listing!");
  res.redirect("/listings");
};
//Edit Route
module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing){
    req.flash("error", "listing you requested does not exist");
    return res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload",  "/upload/w_250,h_250,c_fill,q_auto,f_auto,dpr_2.0");
  res.render("listings/edit", { listing, originalImageUrl });
};
//Update Route
module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if(typeof req.file !== "undefined"){
  let url = req.file.path;
  let filename = req.file.filename;
  listing.image = { url, filename };
  await listing.save();
  }
  req.flash("success", "Successfully updated listing!");
  res.redirect(`/listings/${id}`);
};
//Delete Route
module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
};

//Search Route
module.exports.searchListings = async (req, res) => {
  const { searchQuery } = req.query;
  if (!searchQuery) {
    return res.redirect("/listings");
  }
const allListings = await Listing.find({
  $or: [
    { location: { $regex: searchQuery, $options: "i" } },
    { country: { $regex: searchQuery, $options: "i" } }
  ]
});
  res.render("listings/index", { allListings });
};