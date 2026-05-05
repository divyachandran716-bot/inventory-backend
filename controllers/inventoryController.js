let inventory = require("../model/inventoryData");


exports.addItem = (req, res, next) => {
  try {
    const { name, category, quantity } = req.body;

    const newItem = {
      id: Date.now().toString(),
      name,
      category,
      quantity
    };

    inventory.push(newItem);

    res.status(201).json({
      success: true,
      data: newItem
    });
  } catch (error) {
    next(error);
  }
};

// Get all items (with filter/search)
exports.getItems = (req, res, next) => {
  try {
    let result = [...inventory];

    const { category, minQty, name } = req.query;

    if (category) {
      result = result.filter(item => item.category === category);
    }

    if (minQty) {
      result = result.filter(item => item.quantity >= Number(minQty));
    }

    if (name) {
      result = result.filter(item =>
        item.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    res.json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// Get single item
exports.getItemById = (req, res, next) => {
  try {
    const item = inventory.find(i => i.id === req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    next(error);
  }
};


exports.updateItem = (req, res, next) => {
  try {
    const item = inventory.find(i => i.id === req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    const { name, category, quantity } = req.body;

    if (name) item.name = name;
    if (category) item.category = category;
    if (quantity !== undefined) item.quantity = quantity;

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    next(error);
  }
};


exports.deleteItem = (req, res, next) => {
  try {
    const index = inventory.findIndex(i => i.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: "Item not found" });
    }

    const deleted = inventory.splice(index, 1);

    res.json({
      success: true,
      data: deleted[0]
    });
  } catch (error) {
    next(error);
  }
};