import geminiResponse from "../Gemini.js";
import User from "../models/user.model.js";
import moment from "moment";

// Get current logged-in user
export const getcurrentuser = async (req, res) => {
  try {
    const userId = req.userId;
    const currentUser = await User.findById(userId).select("-password");

    if (!currentUser) {
      return res.status(400).json({ message: "User not found" });
    }

    return res.status(200).json(currentUser);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Get current user error" });
  }
};

// Update assistant
export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;
    let assistantImage;

    if (req.file) {
      assistantImage = await uploadOnCloudinary(req.file.path);
    } else {
      assistantImage = imageUrl;
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { assistantName, assistantImage },
      { new: true }
    ).select("-password");

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Update assistant error" });
  }
};

export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;

    const user = await User.findById(req.userId);
   user.history.push(command)
   user.save()
    const userName = user.name;
    const assistantName = user.assistantName;

    const result = await geminiResponse(command, assistantName, userName);
    console.log("Full Gemini Response:", result);

    if (!result) {
      return res.status(400).json({ response: "Gemini returned nothing" });
    }

    const jsonMatch = result.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      console.log("Couldn't parse JSON from Gemini");
      return res.status(400).json({ response: "Sorry, I can't understand" });
    }

    const gemResult = JSON.parse(jsonMatch[0]);
    console.log(gemResult)
    const { type, userInput, response } = gemResult;

    // Switch case for specific commands
    switch (type) {
      case "get-date":
        return res.json({
          type,
          userInput,
          response: `Current date is ${moment().format("YYYY-MM-DD")}`,
        });

      case "get-time":
        return res.json({
          type,
          userInput,
          response: `Current time is ${moment().format("hh:mm A")}`,
        });

      case "get-day":
        return res.json({
          type,
          userInput,
          response: `Today is ${moment().format("dddd")}`,
        });

      case "get-month":
        return res.json({
          type,
          userInput,
          response: `Current month is ${moment().format("MMMM")}`,
        });

      case "google_search":
      case "youtube_search":
      case "youtube_play":
      case "calculator_open":
      case "instagram_open":
      case "facebook_open":
      case "weather-show":
        return res.json({
          type,
          userInput,
          response,
        });

      default:
        // fallback if type doesn't match
        return res.json({
          type,
          userInput,
          response,
        });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ response: "Ask assistant error" });
  }
};

