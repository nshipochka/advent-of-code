#include <iostream>
#include <fstream>
#include <filesystem>
#include <iomanip> // for std::setw and std::setfill
#include <string>

namespace fs = std::filesystem;

// Function to format the day number as `day-xx`
std::string formatDay(int day) {
    std::ostringstream oss;
    oss << "day-" << std::setw(2) << std::setfill('0') << day;
    return oss.str();
}

// Function to find the first missing day
int findFirstMissingDay(const std::string& solutionsPath) {
    int day = 1;
    while (true) {
        std::string fileName = formatDay(day) + ".cpp";
        if (!fs::exists(solutionsPath + "/" + fileName)) {
            return day; // Found the first missing day
        }
        ++day;
    }
}

int main() {
    std::string solutionsPath = "solutions";
    std::string inputFilesPath = "input-files";

    // Create folders if they don't exist
    fs::create_directories(solutionsPath);
    fs::create_directories(inputFilesPath);

    // Find the first missing day
    int day = findFirstMissingDay(solutionsPath);

    // Format day string
    std::string dayStr = formatDay(day);

    // Create the files
    std::string cppFilePath = solutionsPath + "/" + dayStr + ".cpp";
    std::string inputFilePath = inputFilesPath + "/" + dayStr + "-input.txt";
    std::string testInputFilePath = inputFilesPath + "/" + dayStr + "-test-input.txt";

    // Create day-x.cpp
    std::ofstream cppFile(cppFilePath);
    if (cppFile.is_open()) {
        cppFile << "// " << dayStr << ".cpp\n";
        cppFile << "// Solution for day " << day << "\n";
        cppFile.close();
        std::cout << "Created: " << cppFilePath << std::endl;
    } else {
        std::cerr << "Failed to create: " << cppFilePath << std::endl;
    }

    // Create day-x-input.txt
    std::ofstream inputFile(inputFilePath);
    if (inputFile.is_open()) {
        inputFile.close();
        std::cout << "Created: " << inputFilePath << std::endl;
    } else {
        std::cerr << "Failed to create: " << inputFilePath << std::endl;
    }

    // Create day-x-test-input.txt
    std::ofstream testInputFile(testInputFilePath);
    if (testInputFile.is_open()) {
        testInputFile.close();
        std::cout << "Created: " << testInputFilePath << std::endl;
    } else {
        std::cerr << "Failed to create: " << testInputFilePath << std::endl;
    }

    return 0;
}
