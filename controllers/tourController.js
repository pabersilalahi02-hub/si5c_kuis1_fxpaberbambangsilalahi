const Tour = require('../models/tour');
const Category = require('../models/Category');

// POST /api/tours/categories (untuk membuat data Category dulu - Referencing)
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// POST /api/tours (untuk membuat data Tour lengkap dengan embedding itinerary)
exports.createTour = async (req, res) => {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json({ success: true, data: tour });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /api/tours (Filtering, Sorting, Projection, Pagination + Populate)
exports.getTours = async (req, res) => {
  try {
    // 1. FILTERING
    const filter = {};
    if (req.query.location) {
      filter.location = { $regex: req.query.location, $options: 'i' };
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
    }

    let query = Tour.find(filter).populate('category', 'name description');

    // 2. SORTING
    if (req.query.sort) {
      query = query.sort(req.query.sort.split(',').join(' '));
    } else {
      query = query.sort('-createdAt');
    }

    // 3. PROJECTION
    if (req.query.fields) {
      query = query.select(req.query.fields.split(',').join(' '));
    } else {
      query = query.select('-__v');
    }

    // 4. PAGINATION
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    const tours = await query;
    const total = await Tour.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: tours.length,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      data: tours
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/tours/:id (Mengambil 1 data Tour)
exports.getTourById = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id).populate('category', 'name description');
    if (!tour) {
      return res.status(404).json({ success: false, message: 'Paket wisata tidak ditemukan' });
    }
    res.status(200).json({ success: true, data: tour });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PUT /api/tours/:id (Mengubah data Tour)
exports.updateTour = async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('category', 'name description');

    if (!tour) {
      return res.status(404).json({ success: false, message: 'Paket wisata tidak ditemukan' });
    }

    res.status(200).json({ success: true, message: 'Paket wisata berhasil diperbarui', data: tour });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /api/tours/:id (Menghapus data Tour)
exports.deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);
    if (!tour) {
      return res.status(404).json({ success: false, message: 'Paket wisata tidak ditemukan' });
    }

    res.status(200).json({ success: true, message: 'Paket wisata berhasil dihapus', data: tour });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /api/tours/categories (Mengambil semua Category)
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json({ success: true, count: categories.length, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/tours/categories/:id (Mengubah Category)
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
    }
    res.status(200).json({ success: true, message: 'Kategori berhasil diperbarui', data: category });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /api/tours/categories/:id (Menghapus Category)
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
    }
    res.status(200).json({ success: true, message: 'Kategori berhasil dihapus', data: category });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

