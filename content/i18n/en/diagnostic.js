// Placement test (content/diagnostic.js): English text. Code, answers, solutions and tests stay in content/diagnostic.js.
DJ.i18n.patch({ diagnostic: {
  'm0-1': { area: 'Data literacy', items: [
    { prompt: 'Which of the following is <b>structured</b> data?', options: ['An Excel table of customers: id, name, city', 'Free-text customer reviews', 'Call-center call recordings', 'Product photos on Instagram'] },
    { prompt: 'A manager asked: "What was the average check in the mobile app in September?" According to the analytical question checklist, what is missing here?', options: ['Metric', 'Period', 'Comparison (with a previous period or another group)', 'Segment'] },
    { prompt: 'Data by city: cities with more coffee shops also have more road accidents. Which conclusion is correct?', options: ['Coffee shops cause more road accidents', 'Where there are more accidents, people go to coffee shops more often', 'A common factor (city population size) may affect both; moving together does not prove causation', 'Since there is a link, one metric can be controlled through the other'] }
  ] },

  'm0-2': { area: 'Mathematics', items: [
    { prompt: 'The site had 1,200 visitors, and 84 of them made a purchase. What is the conversion rate in percent?' },
    { prompt: 'Weekly orders: 12, 5, 40, 7, 9, 15. What is the median?' },
    { prompt: 'The price of a product first rose by 20%, then dropped by 20% the following month. What is the overall change compared with the original price, in percent? (If it is a decrease, write it with a minus sign.)' }
  ] },

  'm1-1': { area: 'Spreadsheets', items: [
    { prompt: 'Which formula correctly calculates the average of the numbers in cells <code>B2:B10</code>?', options: ['<code>=AVERAGE(B2:B10)</code>', '<code>=SUM(B2:B10)/10</code>', '<code>=COUNT(B2:B10)</code>', '<code>=MEAN(B2:B10)</code>'] },
    { prompt: 'Cell <code>C2</code> contains the formula <code>=B2*$F$1</code>. If we copy it one row down to <code>C3</code>, what will the formula be?', options: ['<code>=B3*$F$1</code>', '<code>=B3*$F$2</code>', '<code>=B2*$F$1</code>', '<code>=C3*$G$2</code>'] },
    { prompt: 'Table: column A is city, column B is amount.<table><tr><th></th><th>A</th><th>B</th></tr><tr><td>2</td><td>Алматы</td><td>3000</td></tr><tr><td>3</td><td>Астана</td><td>7000</td></tr><tr><td>4</td><td>Алматы</td><td>5000</td></tr><tr><td>5</td><td>Алматы</td><td>8000</td></tr><tr><td>6</td><td>Шымкент</td><td>9000</td></tr><tr><td>7</td><td>Алматы</td><td>4500</td></tr></table>What does the formula <code>=SUMIFS(B2:B7, A2:A7, "Алматы", B2:B7, "&gt;=5000")</code> return?' }
  ] },

  'm1-2': { area: 'SQL basics', items: [
    { prompt: 'From the <code>products</code> table, output products priced above 10,000, starting from the most expensive. Which query is correct?', options: ['<code>SELECT name, price FROM products WHERE price &gt; 10000 ORDER BY price DESC;</code>', '<code>SELECT name, price FROM products WHERE price &gt; 10000 ORDER BY price;</code>', '<code>SELECT name, price FROM products ORDER BY price DESC WHERE price &gt; 10000;</code>', '<code>SELECT name, price FROM products GROUP BY price &gt; 10000;</code>'] },
    { prompt: 'From the <code>products</code> table, output the number of products and the average price for each category (<code>category</code>). Keep only categories with 3 or more products. Columns: <code>category</code>, <code>n</code>, <code>avg_price</code>. Sort by <code>avg_price</code> in descending order.' },
    { prompt: 'For each customer, output the number of <b>delivered</b> (<code>status = \'delivered\'</code>) orders. Customers with no such orders must also appear, with <code>0</code>. Columns: <code>id</code>, <code>name</code>, <code>n_delivered</code>. Sort by customer <code>id</code> in ascending order.' }
  ] },

  'm2-1': { area: 'Python', items: [
    { prompt: 'What does this code print?<pre><code>x = [10, 20, 30, 40]\nprint(x[1:3])</code></pre>', options: ['<code>[10, 20, 30]</code>', '<code>[20, 30]</code>', '<code>[20, 30, 40]</code>', '<code>[10, 20]</code>'] },
    { prompt: 'What does this code print?<pre><code>def add_tax(price):\n    price * 1.12\n\nprint(add_tax(100))</code></pre>', options: ['<code>112.0</code>', '<code>None</code>', '<code>100</code>', 'A <code>NameError</code> error'] },
    { prompt: 'Write the function <code>total_by_city(orders)</code>. <code>orders</code> is a list of dictionaries, for example <code>{"city": "Алматы", "amount": 100}</code>. The function should return a <code>dict</code> with the sum of <code>amount</code> for each city. Rows where <code>amount</code> is <code>None</code> must be skipped.' }
  ] },

  'm2-2': { area: 'pandas', items: [
    { prompt: 'How do we get the rows of DataFrame <code>df</code> where <code>price</code> is greater than 1000?', options: ['<code>df[df[\'price\'] &gt; 1000]</code>', '<code>df[\'price\'] &gt; 1000</code>', '<code>df.where(\'price\' &gt; 1000)</code>', '<code>df[price &gt; 1000]</code>'] },
    { prompt: 'What does this code print?<pre><code>import pandas as pd\ndf = pd.DataFrame({\n    \'city\':   [\'Алматы\', \'Астана\', \'Алматы\', \'Астана\', \'Алматы\'],\n    \'amount\': [100, 200, 300, 400, None]\n})\nprint(df.groupby(\'city\')[\'amount\'].mean()[\'Алматы\'])</code></pre>', options: ['<code>200.0</code>', '<code>133.33</code>', '<code>NaN</code>', '<code>400.0</code>'] },
    { prompt: 'How many rows will the result have, and how many <code>NaN</code> values will be in the <code>city</code> column?<pre><code>orders = pd.DataFrame({\'order_id\': [1, 2, 3, 4],\n                       \'customer_id\': [1, 2, 2, 5]})\ncustomers = pd.DataFrame({\'customer_id\': [1, 2, 3],\n                          \'city\': [\'Алматы\', \'Астана\', \'Шымкент\']})\nm = orders.merge(customers, on=\'customer_id\', how=\'left\')</code></pre>', options: ['4 rows, 1 <code>NaN</code>', '3 rows, 0 <code>NaN</code>', '5 rows, 2 <code>NaN</code>', '4 rows, 0 <code>NaN</code>'] }
  ] },

  'm2-3': { area: 'Git', items: [
    { prompt: 'What does the command <code>git add report.sql</code> do?', options: ['Adds the file changes to the staging area, preparing them for the next commit', 'Sends the file to GitHub', 'Creates a commit immediately', 'Copies the file to a new branch'] },
    { prompt: 'You changed the file <code>report.sql</code> and ran <code>git add report.sql</code>. Now <code>git diff</code> shows nothing. Why?', options: ['<code>git diff</code> shows only changes that are not yet staged; staged changes are shown by <code>git diff --staged</code>', '<code>git add</code> deleted the changes', 'The change went into a commit', 'The file was added to <code>.gitignore</code>'] },
    { prompt: 'A bad commit was pushed to the <code>main</code> branch, which colleagues also use. How do we undo its effect without rewriting history?', options: ['<code>git revert &lt;hash&gt;</code>: create a new commit that reverts the bad one, and push it', 'Run <code>git restore report.sql</code> and push', 'Rewrite the history and run <code>git push --force</code>', 'Delete the <code>.git</code> folder and recreate the repository'] }
  ] },

  'm3-1': { area: 'Statistics', items: [
    { prompt: 'The correlation coefficient between advertising spend and sales is r = −0.9. What does this mean?', options: ['A strong negative linear relationship: when one rises, the other usually falls', 'No relationship', 'A weak positive relationship', 'Advertising reduces sales by 90%'] },
    { prompt: 'The mean exam score is 50 with a standard deviation of 8. What is the z-score of a student who scored 70?' },
    { prompt: 'Delivery time is normally distributed: mean 30 minutes, standard deviation 5 minutes. Using the 68–95–99.7 rule, roughly what percentage of orders are delivered in more than 40 minutes?' }
  ] },

  'm3-2': { area: 'Cleaning and EDA', items: [
    { prompt: 'The <code>city</code> column contains the values <code>Алматы</code>, <code>алматы </code> and <code>Almaty</code>. What kind of problem is this?', options: ['Duplicate rows', 'One value written in different ways: the text needs to be standardized', 'Missing values', 'Outliers'] },
    { prompt: 'The <code>income</code> column has 3% missing values, and the data contains a few very large incomes. We want to keep the rows and fill in the missing values. Which approach is the safest?', options: ['Fill with the mean', 'Fill with the median (if needed, add a column flagging which values were missing)', 'Fill with 0', 'Fill with the maximum value'] },
    { prompt: 'Customer list (name, email):<pre><code>(\' Айгерім \', \'aigerim@mail.kz\')\n(\'Нұрлан\',    \'NURLAN@mail.kz\')\n(\'Ержан\',     None)\n(\'Айгерім\',   \'aigerim@mail.kz\')\n(\'Нұрлан\',    \'nurlan@mail.kz\')\n(\'Мадина\',    None)</code></pre>We merge duplicates by email (case-insensitive), and treat each row without an email as a separate customer. How many unique customers remain?' }
  ] },

  'm3-3': { area: 'Advanced SQL', items: [
    { prompt: 'What does <code>WITH</code> (CTE) do in the query <code>WITH t AS (SELECT ...) SELECT ... FROM t;</code>?', options: ['It creates a permanent new table in the database', 'It creates a named temporary result that is used only within this query', 'It adds an index to a table', 'It is saved in the database as a VIEW'] },
    { prompt: 'Salaries in the analytics department: Гүлнар 750,000, Ақжол 520,000, Камила 520,000, Ерлан 410,000. With <code>ORDER BY salary DESC</code>, what values do <code>ROW_NUMBER()</code>, <code>RANK()</code> and <code>DENSE_RANK()</code> return for Ерлан?', options: ['4, 4, 3', '4, 3, 3', '3, 3, 3', '4, 4, 4'] },
    { prompt: 'From the <code>daily_sales</code> table, output each region\'s daily revenue and its <b>cumulative</b> revenue (the sum accumulated by day within the region). Columns: <code>region</code>, <code>day</code>, <code>revenue</code>, <code>running_total</code>. Sort by <code>region</code>, then by <code>day</code>, in ascending order.' }
  ] },

  'm3-4': { area: 'Visualization', items: [
    { prompt: 'Which chart is best for showing the trend of monthly revenue over the last 12 months?', options: ['Line chart', 'Pie chart', 'Scatter plot', 'Table only'] },
    { prompt: 'On a bar chart the Y axis starts at 95, so the values 98 and 100 look several times apart. What should be done?', options: ['On a bar chart, the Y axis should start at 0', 'To exaggerate the difference, the axis should start at 97', 'The chart should be made 3D', 'Nothing, it is enough that the numbers are correct'] },
    { prompt: 'A manager shows a chart of <b>cumulative</b> revenue since the start of the year and says: "The line keeps going up, everything is fine." But monthly revenue has dropped over the last 3 months. What is correct?', options: ['A cumulative sum never decreases when non-negative values are added, so it hides the decline; a line chart of monthly revenue should be shown', 'The chart is correct: if the cumulative sum grows, monthly revenue grows too', 'Switching to a pie chart would show the decline', 'Making the Y axis logarithmic would solve the problem'] }
  ] },

  'm3-5': { area: 'Power BI', items: [
    { prompt: 'In Power BI, where do you load data, remove unnecessary blank rows, and change column types?', options: ['Power Query', 'In a DAX measure', 'In the format pane of a visual', 'When publishing'] },
    { prompt: 'Which one should be created as a <b>calculated column</b> (the rest should be measures)?', options: ['A "Large / Small" label for each order, for use in a slicer', 'Total revenue', 'Average check', 'A channel\'s share of total revenue'] },
    { prompt: 'Measures:<pre><code>Revenue = SUM(orders[amount])\nShare % = DIVIDE([Revenue], CALCULATE([Revenue], ALL(customers[channel])))</code></pre>The matrix rows are <code>customers[channel]</code>. On the page, the slicer has <code>city = Алматы</code> selected. Revenue in Almaty: instagram 6000, 2gis 3000, referral 3000. Across all cities: instagram 10000, 2gis 6000, referral 4000. What is <code>Share %</code> in the <b>2gis</b> row, in percent?' }
  ] },

  'm3-6': { area: 'Business metrics', items: [
    { prompt: 'Monthly revenue is 1,200,000 ₸ and the number of orders is 300. What is the average order value (AOV) in tenge?' },
    { prompt: 'In a month there were 2,000 active users, of whom 250 paid. Revenue is 1,500,000 ₸. What is the ARPPU in tenge?' },
    { prompt: 'Monthly ARPU is 5,000 ₸, margin is 40%, and monthly churn is 8%. The customer acquisition cost (CAC) is 10,000 ₸. What is the LTV / CAC ratio?' }
  ] },

  'm4-1': { area: 'Probability', items: [
    { prompt: 'A box contains 3 red, 5 blue and 2 green balls. One ball is drawn at random. What is the probability that it is <b>not</b> blue? (a number between 0 and 1)' },
    { prompt: '1,000 sessions: 600 mobile, 400 desktop. Of the mobile sessions, 30 ended in a purchase; of the desktop sessions, 40 did. For a randomly chosen <b>purchase</b>, what is the probability that it came from mobile, P(mobile | purchase)? (a number between 0 and 1)' },
    { prompt: 'Of all transactions, 1% are fraudulent. The model flags 90% of the fraudulent transactions and mistakenly flags 5% of the normal ones. What is the probability that a transaction flagged by the model is truly fraudulent? (a number between 0 and 1)' }
  ] },

  'm4-2': { area: 'A/B testing', items: [
    { prompt: 'In an A/B test, how do we split users into groups A and B?', options: ['Randomly', 'Active users go to B, the rest to A', 'Mobile users go to A, desktop users to B', 'In the first week everyone is in A, in the second week everyone is in B'] },
    { prompt: '900 people visited the site and 90 of them bought. What is the <b>upper</b> bound of the 95% confidence interval for the conversion rate (z = 1.96), in percent?' },
    { prompt: 'A/B test: in group A, 150 of 1,500 people bought; in group B, 195 of 1,500 people bought. What is the z statistic of the two-proportion z-test (pooled SE)? (up to 2 decimal places)' }
  ] },

  'm4-3': { area: 'ML math', items: [
    { prompt: 'Dot product: <code>[2, −1, 3] · [4, 0, 1]</code> = ?' },
    { prompt: 'f(x) = 3x² − 4x + 1. What is the derivative f′(2)?' },
    { prompt: 'Model ŷ = w·x + b, loss = MSE. Data: x = [1, 2, 3], y = [3, 5, 7]. Initial values w = 0, b = 0, learning rate = 0.05. What is w after <b>one</b> step of gradient descent? (up to 3 decimal places)' }
  ] }
} });
