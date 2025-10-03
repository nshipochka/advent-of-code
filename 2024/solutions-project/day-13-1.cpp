const int COST_A = 3, COST_B = 1;

// Priority queue: (cost, presses_A, presses_B)
using State = tuple<int, int, int>;
priority_queue<State, vector<State>, std::greater<>> pq;
pq.push({ 0, 0, 0 }); // Initial state

std::set<std::pair<int, int>> visited;

while (!pq.empty()) {
	auto [cost, presses_A, presses_B] = pq.top();
	pq.pop();

	Point curr(to_point((machine.A *= presses_A)) + to_point((machine.B *= presses_B)));
	if (!curr.is_within_range(machine.prize.x + 1, machine.prize.y + 1))
		continue;

	// Check if already visited
	if (visited.count({ presses_A, presses_B }))
		continue;
	visited.insert({ presses_A, presses_B });

	// Check if reached the prize
	if (curr == machine.prize) {
		return cost;
	}

	// Add next states
	pq.push({ cost + COST_A, presses_A + 1, presses_B });
	pq.push({ cost + COST_B, presses_A, presses_B + 1 });
}

return INT_MAX; // No solution



int main() {
	return 0;
}